import React, { useState, useEffect } from 'react';
import { Search, Users, MapPin, Mail, Phone, Calendar, X, Loader2, UserPlus } from 'lucide-react';
import "./index.css"


const App = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);

  // Fetch users from API
  const fetchUsers = async (isLoadMore = false) => {
    setLoading(true);
    setError('');

    try {
      // Always fetch 10 users by default, no pagination param
      const response = await fetch('https://randomuser.me/api/?results=10');
      const data = await response.json();

      if (isLoadMore) {
        // Add new users to existing list
        setUsers(prev => [...prev, ...data.results]);
        setFilteredUsers(prev => [...prev, ...data.results]);
        setTotalUsers(prev => prev + data.results.length);
      } else {
        // Initial load - replace existing users
        setUsers(data.results);
        setFilteredUsers(data.results);
        setTotalUsers(data.results.length);
      }
    } catch (err) {
      setError('Failed to fetch users. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Filter users based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter(user => {
        const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();
        return fullName.includes(searchTerm.toLowerCase());
      });
      setFilteredUsers(filtered);
    }
  }, [searchTerm, users]);

  // Load initial users
  useEffect(() => {
    // Add a minimum loading time for better UX
    const loadInitialData = async () => {
      await new Promise(resolve => setTimeout(resolve, 2000)); // 2 second delay
      fetchUsers(false);
    };

    loadInitialData();
  }, []);

  // Load more users
  const loadMoreUsers = async () => {
    setLoadingMore(true);
    await fetchUsers(true);
    setLoadingMore(false);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // User Card Component
  const UserCard = ({ user }) => (
    <div
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 border border-gray-100"
      onClick={() => setSelectedUser(user)}
    >
      <div className="p-6">
        <div className="flex items-center space-x-4">
          <img
            src={user.picture.large}
            alt={`${user.name.first} ${user.name.last}`}
            className="w-16 h-16 rounded-full object-cover border-4 border-indigo-100"
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">
              {user.name.title} {user.name.first} {user.name.last}
            </h3>
            <div className="flex items-center text-gray-600 mt-1">
              <Mail className="w-4 h-4 mr-2" />
              <span className="text-sm truncate">{user.email}</span>
            </div>
            <div className="flex items-center text-gray-600 mt-1">
              <MapPin className="w-4 h-4 mr-2" />
              <span className="text-sm">{user.location.city}, {user.location.country}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // User Modal Component
  const UserModal = ({ user, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-6">
            <div className="text-center mb-6">
              <img
                src={user.picture.large}
                alt={`${user.name.first} ${user.name.last}`}
                className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-indigo-100"
              />
              <h2 className="text-2xl font-bold text-gray-900">
                {user.name.title} {user.name.first} {user.name.last}
              </h2>
              <p className="text-gray-600">@{user.login.username}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Mail className="w-5 h-5 text-indigo-600" />
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium text-red-500">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Phone className="w-5 h-5 text-indigo-600" />
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium">{user.phone}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <MapPin className="w-5 h-5 text-indigo-600" />
                <div>
                  <p className="text-sm text-gray-600">Address</p>
                  <p className="font-medium">
                    {user.location.street.number} {user.location.street.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {user.location.city}, {user.location.state} {user.location.postcode}
                  </p>
                  <p className="text-sm text-gray-600">{user.location.country}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Calendar className="w-5 h-5 text-indigo-600" />
                <div>
                  <p className="text-sm text-gray-600">Date of Birth</p>
                  <p className="font-medium">{formatDate(user.dob.date)}</p>
                  <p className="text-sm text-gray-600">{user.dob.age} years old</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <UserPlus className="w-5 h-5 text-indigo-600" />
                <div>
                  <p className="text-sm text-gray-600">Member Since</p>
                  <p className="font-medium">{formatDate(user.registered.date)}</p>
                  <p className="text-sm text-gray-600">{user.registered.age} years ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Users className="w-8 h-8 text-indigo-600" />
              <div>
                <h1 className="text-2xl font-bold text-red-900">User Directory</h1>
                <p className="text-gray-600">Discover and connect with people</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              {totalUsers} users loaded
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search users by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm"
            />
          </div>
          {searchTerm && (
            <p className="mt-2 text-sm text-gray-600">
              Found {filteredUsers.length} user{filteredUsers.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 text-center">
            {error}
          </div>
        )}

        {/* Users Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredUsers.map((user) => (
            <UserCard key={user.login.uuid} user={user} />
          ))}
        </div>

        {/* Empty State */}
        {filteredUsers.length === 0 && !loading && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
            <p className="text-gray-600">
              {searchTerm ? 'Try adjusting your search terms' : 'No users to display'}
            </p>
          </div>
        )}

        {/* Load More Button */}
        {filteredUsers.length > 0 && !searchTerm && (
          <div className="text-center">
            <button
              onClick={loadMoreUsers}
              disabled={loadingMore}
              className="inline-flex items-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-medium rounded-lg transition-colors shadow-lg hover:shadow-xl"
            >
              {loadingMore ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Loading More...
                </>
              ) : (
                <>
                  <UserPlus className="w-5 h-5 mr-2" />
                  Load More Users
                </>
              )}
            </button>
            <p className="text-sm text-gray-500 mt-2">
              Each click loads 10 more random users
            </p>
          </div>
        )}

        {/* Initial Loading State */}
        {loading && filteredUsers.length === 0 && (
          <div className="flex flex-col justify-center items-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-r-purple-400 rounded-full animate-ping"></div>
            </div>
            <div className="mt-6 text-center">
              <div className="min-h-screen flex items-center justify-center bg-white">

                <h1 className="text-4xl font-bold text-red-900">User Directory</h1>
              </div>
              <p className="text-gray-600">Fetching 10 amazing users for you...</p>
              <div className="flex justify-center mt-4 space-x-1">
                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
};

export default App;