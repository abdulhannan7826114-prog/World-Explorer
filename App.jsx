import React, { useState, useEffect } from 'react';
import { Search, AlertCircle, Globe } from 'lucide-react';

export default function WorldExplorer() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const regions = ['all', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Mock data for testing (works in WSL2 without CORS issues)
        const mockData = [
          {
            cca3: "PAK",
            name: { common: "Pakistan", official: "Islamic Republic of Pakistan" },
            flags: { svg: "https://flagcdn.com/pk.svg" },
            capital: ["Islamabad"],
            region: "Asia",
            population: 231402117,
            area: 881912,
            languages: { urd: "Urdu", eng: "English" },
            currencies: { PKR: { name: "Pakistani rupee", symbol: "Rs" } }
          },
          {
            cca3: "FRA",
            name: { common: "France", official: "French Republic" },
            flags: { svg: "https://flagcdn.com/fr.svg" },
            capital: ["Paris"],
            region: "Europe",
            population: 67750000,
            area: 643801,
            languages: { fra: "French" },
            currencies: { EUR: { name: "Euro", symbol: "€" } }
          },
          {
            cca3: "JPN",
            name: { common: "Japan", official: "Japan" },
            flags: { svg: "https://flagcdn.com/jp.svg" },
            capital: ["Tokyo"],
            region: "Asia",
            population: 125124989,
            area: 377975,
            languages: { jpn: "Japanese" },
            currencies: { JPY: { name: "Japanese yen", symbol: "¥" } }
          },
          {
            cca3: "USA",
            name: { common: "United States", official: "United States of America" },
            flags: { svg: "https://flagcdn.com/us.svg" },
            capital: ["Washington, D.C."],
            region: "Americas",
            population: 338289857,
            area: 9833520,
            languages: { eng: "English" },
            currencies: { USD: { name: "United States dollar", symbol: "$" } }
          },
          {
            cca3: "GBR",
            name: { common: "United Kingdom", official: "United Kingdom of Great Britain and Northern Ireland" },
            flags: { svg: "https://flagcdn.com/gb.svg" },
            capital: ["London"],
            region: "Europe",
            population: 67736802,
            area: 242900,
            languages: { eng: "English" },
            currencies: { GBP: { name: "British pound", symbol: "£" } }
          },
          {
            cca3: "AUS",
            name: { common: "Australia", official: "Commonwealth of Australia" },
            flags: { svg: "https://flagcdn.com/au.svg" },
            capital: ["Canberra"],
            region: "Oceania",
            population: 26068792,
            area: 7692024,
            languages: { eng: "English" },
            currencies: { AUD: { name: "Australian dollar", symbol: "$" } }
          },
          {
            cca3: "IND",
            name: { common: "India", official: "Republic of India" },
            flags: { svg: "https://flagcdn.com/in.svg" },
            capital: ["New Delhi"],
            region: "Asia",
            population: 1417173173,
            area: 3287263,
            languages: { hin: "Hindi", eng: "English" },
            currencies: { INR: { name: "Indian rupee", symbol: "₹" } }
          },
          {
            cca3: "DEU",
            name: { common: "Germany", official: "Federal Republic of Germany" },
            flags: { svg: "https://flagcdn.com/de.svg" },
            capital: ["Berlin"],
            region: "Europe",
            population: 84457000,
            area: 357022,
            languages: { deu: "German" },
            currencies: { EUR: { name: "Euro", symbol: "€" } }
          },
          {
            cca3: "BRA",
            name: { common: "Brazil", official: "Federative Republic of Brazil" },
            flags: { svg: "https://flagcdn.com/br.svg" },
            capital: ["Brasília"],
            region: "Americas",
            population: 215313498,
            area: 8514877,
            languages: { por: "Portuguese" },
            currencies: { BRL: { name: "Brazilian real", symbol: "R$" } }
          },
          {
            cca3: "ZAF",
            name: { common: "South Africa", official: "Republic of South Africa" },
            flags: { svg: "https://flagcdn.com/za.svg" },
            capital: ["Pretoria", "Cape Town", "Bloemfontein"],
            region: "Africa",
            population: 60142978,
            area: 1221037,
            languages: { zul: "Zulu", xho: "Xhosa", afr: "Afrikaans" },
            currencies: { ZAR: { name: "South African rand", symbol: "R" } }
          },
          {
            cca3: "CAN",
            name: { common: "Canada", official: "Canada" },
            flags: { svg: "https://flagcdn.com/ca.svg" },
            capital: ["Ottawa"],
            region: "Americas",
            population: 40097761,
            area: 9984670,
            languages: { eng: "English", fra: "French" },
            currencies: { CAD: { name: "Canadian dollar", symbol: "$" } }
          },
          {
            cca3: "CHN",
            name: { common: "China", official: "People's Republic of China" },
            flags: { svg: "https://flagcdn.com/cn.svg" },
            capital: ["Beijing"],
            region: "Asia",
            population: 1425887337,
            area: 9596961,
            languages: { zho: "Chinese" },
            currencies: { CNY: { name: "Chinese yuan", symbol: "¥" } }
          },
          {
            cca3: "MEX",
            name: { common: "Mexico", official: "Mexican United States" },
            flags: { svg: "https://flagcdn.com/mx.svg" },
            capital: ["Mexico City"],
            region: "Americas",
            population: 128932753,
            area: 1964375,
            languages: { spa: "Spanish" },
            currencies: { MXN: { name: "Mexican peso", symbol: "$" } }
          },
          {
            cca3: "ITA",
            name: { common: "Italy", official: "Italian Republic" },
            flags: { svg: "https://flagcdn.com/it.svg" },
            capital: ["Rome"],
            region: "Europe",
            population: 57550311,
            area: 301340,
            languages: { ita: "Italian" },
            currencies: { EUR: { name: "Euro", symbol: "€" } }
          },
          {
            cca3: "ESP",
            name: { common: "Spain", official: "Kingdom of Spain" },
            flags: { svg: "https://flagcdn.com/es.svg" },
            capital: ["Madrid"],
            region: "Europe",
            population: 47351567,
            area: 505992,
            languages: { spa: "Spanish" },
            currencies: { EUR: { name: "Euro", symbol: "€" } }
          }
        ];
        
        const sorted = mockData.sort((a, b) => 
          (a.name?.common || '').localeCompare(b.name?.common || '')
        );
        setCountries(sorted);
        setFilteredCountries(sorted);
      } catch (err) {
        setError(err.message || 'Failed to load countries. Please try again.');
        setCountries([]);
        setFilteredCountries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  // Handle search and region filtering
  useEffect(() => {
    let results = countries;

    // Filter by region
    if (selectedRegion !== 'all') {
      results = results.filter(country => country.region === selectedRegion);
    }

    // Filter by search term
    if (searchTerm.trim()) {
      results = results.filter(country => {
        const name = country.name?.common || '';
        const officialName = country.name?.official || '';
        const capital = country.capital?.[0] || '';
        
        const search = searchTerm.toLowerCase();
        return (
          name.toLowerCase().includes(search) ||
          officialName.toLowerCase().includes(search) ||
          capital.toLowerCase().includes(search)
        );
      });
    }

    setFilteredCountries(results);
  }, [searchTerm, selectedRegion, countries]);

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full border-l-4 border-red-500">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-8 h-8 text-red-500 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">Oops!</h2>
              <p className="text-slate-600 mb-4">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition font-medium"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-slate-900">World Explorer</h1>
          </div>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by country name, official name, or capital..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Region Filter */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-slate-600 mb-3">Filter by Region</p>
          <div className="flex flex-wrap gap-2">
            {regions.map(region => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  selectedRegion === region
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-slate-700 border border-slate-300 hover:border-blue-500'
                }`}
              >
                {region === 'all' ? 'All Regions' : region}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-600 font-medium">Loading countries...</p>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredCountries.length === 0 && (
          <div className="text-center py-16">
            <Globe className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No countries found</h3>
            <p className="text-slate-600">
              {searchTerm || selectedRegion !== 'all'
                ? "Try adjusting your search or filters"
                : "Something went wrong while loading countries"}
            </p>
          </div>
        )}

        {/* Countries Grid */}
        {!loading && filteredCountries.length > 0 && (
          <>
            <p className="text-sm text-slate-600 mb-6 font-medium">
              Showing {filteredCountries.length} of {countries.length} countries
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCountries.map(country => (
                <div
                  key={country.cca3}
                  className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1"
                >
                  {/* Flag */}
                  {country.flags?.svg && (
                    <img
                      src={country.flags.svg}
                      alt={`${country.name?.common} flag`}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-bold text-slate-900 text-lg mb-3 line-clamp-2">
                      {country.name?.common}
                    </h3>

                    <div className="space-y-2 text-sm text-slate-700">
                      {country.capital && (
                        <p>
                          <span className="font-semibold text-slate-900">Capital:</span> {country.capital[0]}
                        </p>
                      )}
                      {country.region && (
                        <p>
                          <span className="font-semibold text-slate-900">Region:</span> {country.region}
                        </p>
                      )}
                      {country.population && (
                        <p>
                          <span className="font-semibold text-slate-900">Population:</span>{' '}
                          {(country.population / 1_000_000).toFixed(1)}M
                        </p>
                      )}
                      {country.area && (
                        <p>
                          <span className="font-semibold text-slate-900">Area:</span>{' '}
                          {(country.area / 1_000).toFixed(0)}k km²
                        </p>
                      )}
                      {country.languages && (
                        <p>
                          <span className="font-semibold text-slate-900">Languages:</span>{' '}
                          {Object.values(country.languages).join(', ')}
                        </p>
                      )}
                    </div>

                    {/* Currencies */}
                    {country.currencies && (
                      <div className="mt-4 pt-3 border-t border-slate-200">
                        <p className="text-xs font-semibold text-slate-600 uppercase mb-2">
                          Currencies
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {Object.entries(country.currencies).map(([code, curr]) => (
                            <span
                              key={code}
                              className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded"
                            >
                              {code}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-slate-600">
          <p>Data from <a href="https://restcountries.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">REST Countries API</a></p>
        </div>
      </footer>
    </div>
  );
}
