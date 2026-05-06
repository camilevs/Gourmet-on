import { useState, useEffect, useRef } from 'react'
import { FaMagnifyingGlass } from 'react-icons/fa6'

export default function FoodMenu() {
  const [categories, setCategories] = useState([])
  const [meals,    setMeals]    = useState([])
  const [category, setCategory] = useState('')
  const [query,    setQuery]    = useState('')
  const [isSearch, setIsSearch] = useState(false)
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)
  const debounceRef = useRef(null)

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
      .then(r => r.json())
      .then(data => {
        const names = (data.categories || []).map(c => c.strCategory)
        setCategories(names)
        if (names.length > 0) setCategory(names[0])
      })
      .catch(() => {})
  }, [])

  const fetchByCategory = async (cat) => {
    setLoading(true)
    setError(null)
    try {
      const res  = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`
      )
      if (!res.ok) throw new Error('Erro ao buscar pratos')
      const data = await res.json()
      setMeals((data.meals || []).slice(0, 8).map(m => ({ ...m, strCategory: cat })))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchBySearch = async (term) => {
    setLoading(true)
    setError(null)
    try {
      const res  = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`
      )
      if (!res.ok) throw new Error('Erro ao buscar pratos')
      const data = await res.json()
      setMeals((data.meals || []).slice(0, 8))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!isSearch && category) {
      fetchByCategory(category)
    }
  }, [category, isSearch])

  const handleSearch = (e) => {
    const value = e.target.value
    setQuery(value)

    clearTimeout(debounceRef.current)

    if (value.trim() === '') {
      setIsSearch(false)
      return
    }

    setIsSearch(true)
    debounceRef.current = setTimeout(() => {
      fetchBySearch(value.trim())
    }, 500)
  }

  const handleCategoryClick = (cat) => {
    setQuery('')
    setIsSearch(false)
    setCategory(cat)
  }

  return (
    <section id="cardapio" className="py-24 bg-brand-card scroll-mt-[72px]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-brand-orange font-semibold uppercase tracking-widest text-sm mb-3">
            Cardápio
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-black text-white">
            O que está{' '}
            <span className="text-brand-orange">disponível hoje</span>
          </h2>
          <p className="text-gray-400 mt-3">
            Dados em tempo real via{' '}
            <span className="text-brand-orange font-medium">TheMealDB API</span>
          </p>
        </div>

        {/* Busca */}
        <div className="flex justify-center mb-6">
          <div className="relative w-full max-w-md">
            <FaMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={handleSearch}
              placeholder="Buscar prato por nome..."
              className="w-full bg-brand-dark border border-brand-muted rounded-full pl-10 pr-5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-orange transition"
            />
          </div>
        </div>

        {/* Filtros de categoria */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                !isSearch && category === cat
                  ? 'bg-brand-orange text-white scale-105'
                  : 'bg-brand-muted text-gray-300 hover:bg-brand-orange/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center py-16">
            <span className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="text-center text-red-400 py-8">{error}</p>
        )}

        {/* Sem resultados */}
        {!loading && !error && meals.length === 0 && (
          <p className="text-center text-gray-500 py-8">Nenhum prato encontrado.</p>
        )}

        {/* Grid de pratos */}
        {!loading && !error && meals.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {meals.map(meal => (
              <div
                key={meal.idMeal}
                className="bg-brand-dark rounded-2xl overflow-hidden border border-brand-muted hover:border-brand-orange/40 transition-all hover:-translate-y-1 duration-200 group"
              >
                <div className="relative overflow-hidden h-40">
                  <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-4">
                  <p className="text-white text-sm font-semibold leading-snug line-clamp-2">
                    {meal.strMeal}
                  </p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    {meal.strCategory && (
                      <span className="text-brand-gold text-xs font-medium">{meal.strCategory}</span>
                    )}
                    {meal.strArea && (
                      <span className="text-gray-500 text-xs">{meal.strArea}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
