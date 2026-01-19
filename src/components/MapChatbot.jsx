import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
  DirectionsRenderer,
} from '@react-google-maps/api';

// Map container style
const containerStyle = {
  width: '100%',
  height: '100%',
};

// Default center (San Francisco)
const defaultCenter = {
  lat: 37.7749,
  lng: -122.4194,
};

// Libraries to load
const libraries = ['places', 'geometry'];

// Intent types for parsing user queries
const INTENT_TYPES = {
  SEARCH_NEARBY: 'search_nearby',
  GET_DIRECTIONS: 'get_directions',
  FIND_PLACE: 'find_place',
  DISTANCE: 'distance',
  CURRENT_LOCATION: 'current_location',
  GENERAL: 'general',
};

// Place types mapping for natural language
const PLACE_TYPE_MAPPING = {
  restaurant: 'restaurant',
  restaurants: 'restaurant',
  food: 'restaurant',
  eat: 'restaurant',
  dining: 'restaurant',
  cafe: 'cafe',
  cafes: 'cafe',
  coffee: 'cafe',
  hospital: 'hospital',
  hospitals: 'hospital',
  medical: 'hospital',
  doctor: 'doctor',
  pharmacy: 'pharmacy',
  drugstore: 'pharmacy',
  gas: 'gas_station',
  'gas station': 'gas_station',
  fuel: 'gas_station',
  hotel: 'lodging',
  hotels: 'lodging',
  lodging: 'lodging',
  stay: 'lodging',
  accommodation: 'lodging',
  bank: 'bank',
  banks: 'bank',
  atm: 'atm',
  grocery: 'grocery_or_supermarket',
  supermarket: 'grocery_or_supermarket',
  store: 'store',
  shop: 'store',
  shopping: 'shopping_mall',
  mall: 'shopping_mall',
  gym: 'gym',
  fitness: 'gym',
  park: 'park',
  parks: 'park',
  school: 'school',
  schools: 'school',
  university: 'university',
  college: 'university',
  library: 'library',
  museum: 'museum',
  movies: 'movie_theater',
  cinema: 'movie_theater',
  theater: 'movie_theater',
  bar: 'bar',
  bars: 'bar',
  nightlife: 'night_club',
  club: 'night_club',
  airport: 'airport',
  train: 'train_station',
  bus: 'bus_station',
  parking: 'parking',
  police: 'police',
  'fire station': 'fire_station',
  church: 'church',
  mosque: 'mosque',
  temple: 'hindu_temple',
  synagogue: 'synagogue',
  dentist: 'dentist',
  veterinary: 'veterinary_care',
  vet: 'veterinary_care',
  spa: 'spa',
  salon: 'hair_care',
  laundry: 'laundry',
  post: 'post_office',
  'post office': 'post_office',
};

// Parse user intent from message
function parseIntent(message) {
  const lowerMessage = message.toLowerCase().trim();

  // Check for directions/navigation intent
  if (
    lowerMessage.includes('directions to') ||
    lowerMessage.includes('how to get to') ||
    lowerMessage.includes('navigate to') ||
    lowerMessage.includes('route to') ||
    lowerMessage.includes('take me to') ||
    lowerMessage.match(/get\s+(me\s+)?to/)
  ) {
    const destinationMatch = lowerMessage.match(
      /(?:directions to|how to get to|navigate to|route to|take me to|get (?:me )?to)\s+(.+)/
    );
    return {
      type: INTENT_TYPES.GET_DIRECTIONS,
      destination: destinationMatch ? destinationMatch[1].trim() : null,
    };
  }

  // Check for distance query
  if (
    lowerMessage.includes('how far') ||
    lowerMessage.includes('distance to') ||
    lowerMessage.includes('distance from') ||
    lowerMessage.includes('distance between')
  ) {
    const placeMatch = lowerMessage.match(
      /(?:how far (?:is|to)|distance (?:to|from|between))\s+(.+?)(?:\s+(?:from|to|and)\s+(.+))?$/
    );
    return {
      type: INTENT_TYPES.DISTANCE,
      place1: placeMatch ? placeMatch[1].trim() : null,
      place2: placeMatch ? placeMatch[2]?.trim() : null,
    };
  }

  // Check for current location request
  if (
    lowerMessage.includes('my location') ||
    lowerMessage.includes('where am i') ||
    lowerMessage.includes('current location') ||
    lowerMessage.includes('locate me')
  ) {
    return { type: INTENT_TYPES.CURRENT_LOCATION };
  }

  // Check for nearby search intent
  const nearbyPatterns = [
    /(?:find|show|search|look for|where (?:is|are)|locate|get)\s+(?:me\s+)?(?:some\s+)?(?:nearby\s+)?(.+?)(?:\s+near(?:by)?(?:\s+me)?|\s+around(?:\s+(?:me|here))?|\s+close(?:\s+by)?)?$/,
    /(?:nearby|closest|nearest)\s+(.+)/,
    /(.+?)\s+(?:near(?:by)?(?:\s+me)?|around(?:\s+(?:me|here))?|close(?:\s+by)?)$/,
    /what(?:'s| is| are)\s+(?:nearby|around|close)/,
  ];

  for (const pattern of nearbyPatterns) {
    const match = lowerMessage.match(pattern);
    if (match) {
      const searchTerm = match[1]?.trim();
      // Try to map to a place type
      let placeType = null;
      for (const [keyword, type] of Object.entries(PLACE_TYPE_MAPPING)) {
        if (searchTerm?.includes(keyword)) {
          placeType = type;
          break;
        }
      }
      return {
        type: INTENT_TYPES.SEARCH_NEARBY,
        query: searchTerm,
        placeType,
      };
    }
  }

  // Check for specific place search
  if (
    lowerMessage.includes('find') ||
    lowerMessage.includes('search') ||
    lowerMessage.includes('where is') ||
    lowerMessage.includes('locate')
  ) {
    const placeMatch = lowerMessage.match(
      /(?:find|search|where is|locate)\s+(.+)/
    );
    return {
      type: INTENT_TYPES.FIND_PLACE,
      query: placeMatch ? placeMatch[1].trim() : lowerMessage,
    };
  }

  // Default: try to interpret as a place search
  return {
    type: INTENT_TYPES.GENERAL,
    query: lowerMessage,
  };
}

// Get rating stars
function getRatingStars(rating) {
  if (!rating) return '';
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  let stars = '★'.repeat(fullStars);
  if (hasHalf) stars += '½';
  stars += '☆'.repeat(5 - fullStars - (hasHalf ? 1 : 0));
  return stars;
}

// Message component
function ChatMessage({ message, onPlaceClick }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
          isUser
            ? 'bg-emerald-600 text-white rounded-br-md'
            : 'bg-gray-100 text-gray-800 rounded-bl-md'
        }`}
      >
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>

        {message.places && message.places.length > 0 && (
          <div className="mt-3 space-y-2">
            {message.places.map((place, index) => (
              <button
                key={place.place_id || index}
                onClick={() => onPlaceClick(place)}
                className="w-full text-left bg-white rounded-lg p-2.5 hover:bg-gray-50 transition-colors shadow-sm border border-gray-200"
              >
                <div className="font-medium text-gray-900 text-sm">
                  {index + 1}. {place.name}
                </div>
                {place.vicinity && (
                  <div className="text-xs text-gray-500 mt-0.5">
                    {place.vicinity}
                  </div>
                )}
                <div className="flex items-center gap-2 mt-1">
                  {place.rating && (
                    <span className="text-xs text-amber-500">
                      {getRatingStars(place.rating)} ({place.rating})
                    </span>
                  )}
                  {place.opening_hours && (
                    <span
                      className={`text-xs ${
                        place.opening_hours.isOpen()
                          ? 'text-emerald-600'
                          : 'text-red-500'
                      }`}
                    >
                      {place.opening_hours.isOpen() ? 'Open' : 'Closed'}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {message.directions && (
          <div className="mt-3 bg-white rounded-lg p-3 shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 text-emerald-600 mb-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              <span className="font-medium text-sm">Directions</span>
            </div>
            <div className="text-xs text-gray-600 space-y-1">
              <p><strong>Distance:</strong> {message.directions.distance}</p>
              <p><strong>Duration:</strong> {message.directions.duration}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Suggested queries component
function SuggestedQueries({ onSelect }) {
  const suggestions = [
    'Find restaurants nearby',
    'Where is the nearest gas station?',
    'Show me coffee shops around me',
    'Directions to the airport',
    'Find hotels near me',
    'How far is the nearest hospital?',
  ];

  return (
    <div className="px-4 py-3 border-t border-gray-100">
      <p className="text-xs text-gray-500 mb-2">Try asking:</p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSelect(suggestion)}
            className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}

// Main MapChatbot component
export default function MapChatbot({ apiKey, isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm your map assistant. Ask me about places nearby, directions, or distances. I can help you find restaurants, gas stations, hospitals, and more!",
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [map, setMap] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(defaultCenter);
  const [markers, setMarkers] = useState([]);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [directions, setDirections] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Load Google Maps script
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey || '',
    libraries,
  });

  // Memoize map options
  const mapOptions = useMemo(() => ({
    disableDefaultUI: false,
    zoomControl: true,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: false,
    styles: [
      {
        featureType: 'poi',
        elementType: 'labels',
        stylers: [{ visibility: 'off' }],
      },
    ],
  }), []);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Get current location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setCurrentLocation(location);
          if (map) {
            map.panTo(location);
            map.setZoom(14);
          }
        },
        (error) => {
          console.log('Geolocation error:', error.message);
          // currentLocation already defaults to defaultCenter
        }
      );
    }
    // If geolocation is not available, currentLocation already defaults to defaultCenter
  }, [map]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Handle map load
  const onMapLoad = useCallback((mapInstance) => {
    setMap(mapInstance);
    if (currentLocation) {
      mapInstance.panTo(currentLocation);
    }
  }, [currentLocation]);

  // Search nearby places
  const searchNearby = useCallback(async (query, placeType, location) => {
    if (!map || !window.google) return null;

    const service = new window.google.maps.places.PlacesService(map);
    const searchLocation = location || currentLocation || defaultCenter;

    return new Promise((resolve) => {
      const request = {
        location: searchLocation,
        radius: 5000,
        ...(placeType ? { type: placeType } : { keyword: query }),
      };

      service.nearbySearch(request, (results, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK && results) {
          resolve(results.slice(0, 5));
        } else {
          resolve([]);
        }
      });
    });
  }, [map, currentLocation]);

  // Find a specific place
  const findPlace = useCallback(async (query) => {
    if (!map || !window.google) return null;

    const service = new window.google.maps.places.PlacesService(map);

    return new Promise((resolve) => {
      service.findPlaceFromQuery(
        {
          query,
          fields: ['name', 'geometry', 'formatted_address', 'place_id', 'rating', 'opening_hours', 'photos'],
        },
        (results, status) => {
          if (status === window.google.maps.places.PlacesServiceStatus.OK && results) {
            resolve(results[0]);
          } else {
            resolve(null);
          }
        }
      );
    });
  }, [map]);

  // Get directions
  const getDirections = useCallback(async (destination) => {
    if (!window.google || !currentLocation) return null;

    const directionsService = new window.google.maps.DirectionsService();

    return new Promise((resolve) => {
      directionsService.route(
        {
          origin: currentLocation,
          destination,
          travelMode: window.google.maps.TravelMode.DRIVING,
        },
        (result, status) => {
          if (status === window.google.maps.DirectionsStatus.OK) {
            resolve(result);
          } else {
            resolve(null);
          }
        }
      );
    });
  }, [currentLocation]);

  // Calculate distance between two points
  const calculateDistance = useCallback(async (origin, destination) => {
    if (!window.google) return null;

    const service = new window.google.maps.DistanceMatrixService();

    return new Promise((resolve) => {
      service.getDistanceMatrix(
        {
          origins: [origin],
          destinations: [destination],
          travelMode: window.google.maps.TravelMode.DRIVING,
        },
        (response, status) => {
          if (status === 'OK' && response.rows[0].elements[0].status === 'OK') {
            resolve(response.rows[0].elements[0]);
          } else {
            resolve(null);
          }
        }
      );
    });
  }, []);

  // Process user message
  const processMessage = useCallback(async (userMessage) => {
    const intent = parseIntent(userMessage);
    let response = { content: '', places: null, directions: null };

    try {
      switch (intent.type) {
        case INTENT_TYPES.CURRENT_LOCATION: {
          if (currentLocation) {
            response.content = `Your current location is approximately at coordinates:\nLatitude: ${currentLocation.lat.toFixed(6)}\nLongitude: ${currentLocation.lng.toFixed(6)}\n\nI've centered the map on your location.`;
            map?.panTo(currentLocation);
            map?.setZoom(15);
          } else {
            response.content = "I couldn't determine your current location. Please ensure location services are enabled in your browser.";
          }
          break;
        }

        case INTENT_TYPES.SEARCH_NEARBY: {
          const places = await searchNearby(intent.query, intent.placeType, currentLocation);
          if (places && places.length > 0) {
            response.content = `I found ${places.length} ${intent.query || 'places'} nearby:`;
            response.places = places;

            // Set markers
            const newMarkers = places.map((place) => ({
              position: {
                lat: place.geometry.location.lat(),
                lng: place.geometry.location.lng(),
              },
              place,
            }));
            setMarkers(newMarkers);

            // Fit bounds
            if (map && places.length > 0) {
              const bounds = new window.google.maps.LatLngBounds();
              places.forEach((place) => {
                bounds.extend(place.geometry.location);
              });
              if (currentLocation) {
                bounds.extend(currentLocation);
              }
              map.fitBounds(bounds);
            }
          } else {
            response.content = `Sorry, I couldn't find any ${intent.query || 'places'} nearby. Try a different search term or expand your search area.`;
          }
          break;
        }

        case INTENT_TYPES.FIND_PLACE: {
          const place = await findPlace(intent.query);
          if (place) {
            response.content = `Found: ${place.name}\n${place.formatted_address || ''}\n${place.rating ? `Rating: ${getRatingStars(place.rating)} (${place.rating})` : ''}`;

            const location = {
              lat: place.geometry.location.lat(),
              lng: place.geometry.location.lng(),
            };
            setMarkers([{ position: location, place }]);
            map?.panTo(location);
            map?.setZoom(15);
          } else {
            response.content = `I couldn't find "${intent.query}". Please try a more specific search term.`;
          }
          break;
        }

        case INTENT_TYPES.GET_DIRECTIONS: {
          if (!currentLocation) {
            response.content = "I need your current location to provide directions. Please enable location services.";
            break;
          }

          if (!intent.destination) {
            response.content = "Where would you like directions to? Please specify a destination.";
            break;
          }

          const place = await findPlace(intent.destination);
          if (!place) {
            response.content = `I couldn't find "${intent.destination}". Please try a more specific location.`;
            break;
          }

          const directionsResult = await getDirections(place.geometry.location);
          if (directionsResult) {
            setDirections(directionsResult);
            setMarkers([]);

            const route = directionsResult.routes[0].legs[0];
            response.content = `Directions to ${place.name}:`;
            response.directions = {
              distance: route.distance.text,
              duration: route.duration.text,
            };
          } else {
            response.content = `Sorry, I couldn't calculate directions to ${place.name}.`;
          }
          break;
        }

        case INTENT_TYPES.DISTANCE: {
          if (!intent.place1) {
            response.content = "Please specify a location to calculate the distance to.";
            break;
          }

          const origin = intent.place2 ? await findPlace(intent.place1) : currentLocation;
          const destQuery = intent.place2 || intent.place1;
          const destination = await findPlace(destQuery);

          if (!origin) {
            response.content = "I couldn't determine the origin location. Please enable location services or specify a starting point.";
            break;
          }

          if (!destination) {
            response.content = `I couldn't find "${destQuery}". Please try a more specific location.`;
            break;
          }

          const originLatLng = origin.lat
            ? origin
            : { lat: origin.geometry.location.lat(), lng: origin.geometry.location.lng() };
          const destLatLng = {
            lat: destination.geometry.location.lat(),
            lng: destination.geometry.location.lng(),
          };

          const distanceResult = await calculateDistance(originLatLng, destLatLng);
          if (distanceResult) {
            response.content = `Distance to ${destination.name}:\n• ${distanceResult.distance.text}\n• ${distanceResult.duration.text} by car`;

            setMarkers([{ position: destLatLng, place: destination }]);
            map?.panTo(destLatLng);
            map?.setZoom(14);
          } else {
            response.content = `Sorry, I couldn't calculate the distance to ${destination.name}.`;
          }
          break;
        }

        default: {
          // Try as a general place search
          const places = await searchNearby(intent.query, null, currentLocation);
          if (places && places.length > 0) {
            response.content = `Here's what I found for "${intent.query}":`;
            response.places = places;

            const newMarkers = places.map((place) => ({
              position: {
                lat: place.geometry.location.lat(),
                lng: place.geometry.location.lng(),
              },
              place,
            }));
            setMarkers(newMarkers);

            if (map && places.length > 0) {
              const bounds = new window.google.maps.LatLngBounds();
              places.forEach((place) => {
                bounds.extend(place.geometry.location);
              });
              if (currentLocation) {
                bounds.extend(currentLocation);
              }
              map.fitBounds(bounds);
            }
          } else {
            response.content = `I can help you with:\n• Finding places nearby (e.g., "Find restaurants near me")\n• Getting directions (e.g., "Directions to the airport")\n• Calculating distances (e.g., "How far is Central Park?")\n• Locating specific places (e.g., "Where is Times Square?")\n\nWhat would you like to know?`;
          }
        }
      }
    } catch (error) {
      console.error('Error processing message:', error);
      response.content = "Sorry, I encountered an error. Please try again.";
    }

    return response;
  }, [map, currentLocation, searchNearby, findPlace, getDirections, calculateDistance]);

  // Handle sending a message
  const handleSendMessage = useCallback(async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);
    setDirections(null);

    const response = await processMessage(userMessage);

    setMessages((prev) => [...prev, { role: 'assistant', ...response }]);
    setIsLoading(false);
  }, [inputValue, isLoading, processMessage]);

  // Handle key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Handle place click from chat
  const handlePlaceClick = useCallback((place) => {
    const location = {
      lat: place.geometry.location.lat(),
      lng: place.geometry.location.lng(),
    };
    map?.panTo(location);
    map?.setZoom(16);
    setSelectedMarker(place);
  }, [map]);

  // Handle suggested query selection
  const handleSuggestedQuery = (query) => {
    setInputValue(query);
    inputRef.current?.focus();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Map Section */}
        <div className="w-1/2 relative bg-gray-100">
          {loadError && (
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="text-center">
                <svg className="w-12 h-12 mx-auto text-red-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p className="text-red-600 font-medium">Failed to load Google Maps</p>
                <p className="text-sm text-gray-500 mt-1">Please check your API key</p>
              </div>
            </div>
          )}

          {!isLoaded && !loadError && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin mb-3 mx-auto"></div>
                <p className="text-sm text-gray-500">Loading map...</p>
              </div>
            </div>
          )}

          {isLoaded && (
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={currentLocation || defaultCenter}
              zoom={13}
              onLoad={onMapLoad}
              options={mapOptions}
            >
              {/* Current location marker */}
              {currentLocation && (
                <Marker
                  position={currentLocation}
                  icon={{
                    path: window.google?.maps?.SymbolPath?.CIRCLE,
                    scale: 8,
                    fillColor: '#10b981',
                    fillOpacity: 1,
                    strokeColor: '#ffffff',
                    strokeWeight: 3,
                  }}
                  title="Your location"
                />
              )}

              {/* Place markers */}
              {markers.map((marker, index) => (
                <Marker
                  key={marker.place?.place_id || index}
                  position={marker.position}
                  onClick={() => setSelectedMarker(marker.place)}
                  label={{
                    text: String(index + 1),
                    color: 'white',
                    fontSize: '12px',
                    fontWeight: 'bold',
                  }}
                />
              ))}

              {/* Info window */}
              {selectedMarker && (
                <InfoWindow
                  position={{
                    lat: selectedMarker.geometry.location.lat(),
                    lng: selectedMarker.geometry.location.lng(),
                  }}
                  onCloseClick={() => setSelectedMarker(null)}
                >
                  <div className="p-1 max-w-xs">
                    <h3 className="font-semibold text-gray-900">{selectedMarker.name}</h3>
                    {selectedMarker.vicinity && (
                      <p className="text-sm text-gray-600 mt-1">{selectedMarker.vicinity}</p>
                    )}
                    {selectedMarker.rating && (
                      <p className="text-sm text-amber-500 mt-1">
                        {getRatingStars(selectedMarker.rating)} ({selectedMarker.rating})
                      </p>
                    )}
                    {selectedMarker.opening_hours && (
                      <p className={`text-sm mt-1 ${selectedMarker.opening_hours.isOpen() ? 'text-emerald-600' : 'text-red-500'}`}>
                        {selectedMarker.opening_hours.isOpen() ? 'Open now' : 'Closed'}
                      </p>
                    )}
                  </div>
                </InfoWindow>
              )}

              {/* Directions renderer */}
              {directions && (
                <DirectionsRenderer
                  directions={directions}
                  options={{
                    polylineOptions: {
                      strokeColor: '#10b981',
                      strokeWeight: 5,
                    },
                  }}
                />
              )}
            </GoogleMap>
          )}
        </div>

        {/* Chat Section */}
        <div className="w-1/2 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gradient-to-r from-emerald-600 to-emerald-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-white font-semibold">Map Assistant</h2>
                <p className="text-emerald-100 text-xs">Ask me about places & directions</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            {messages.map((message, index) => (
              <ChatMessage
                key={index}
                message={message}
                onPlaceClick={handlePlaceClick}
              />
            ))}

            {isLoading && (
              <div className="flex justify-start mb-3">
                <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested queries */}
          {messages.length === 1 && (
            <SuggestedQueries onSelect={handleSuggestedQuery} />
          )}

          {/* Input area */}
          <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about places, directions, or distances..."
                className="flex-1 px-4 py-2.5 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                disabled={isLoading || !isLoaded}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading || !isLoaded}
                className="w-10 h-10 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-full flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>

            {!apiKey && (
              <p className="text-xs text-amber-600 mt-2 text-center">
                Add your Google Maps API key to enable map features
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
