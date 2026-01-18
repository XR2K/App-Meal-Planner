import React, { useState, useEffect } from 'react';
import { MealPlanner } from './components/MealPlanner';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { RecipeModal } from './components/RecipeModal';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateSmartPlan } from './utils/planner';
import { generateId } from './utils/helpers';
import { DEFAULT_MEALS } from './constants';
import { WeekPlan, MealHistory, Meal } from './types';

const Toast: React.FC<{ message: string; show: boolean; onClose: () => void }> = ({ message, show, onClose }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in flex items-center gap-2">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
      {message}
    </div>
  );
};

const App: React.FC = () => {
  // State for Favorites (Now Meal objects)
  const [favorites, setFavorites] = useLocalStorage<Meal[]>('nutriplan_favorites_v2', DEFAULT_MEALS);
  
  // State for the Current Week Plan
  const [plan, setPlan] = useLocalStorage<WeekPlan>('nutriplan_week', {});
  
  // State for History
  const [history, setHistory] = useLocalStorage<MealHistory>('nutriplan_history', { lastWeekMeals: [] });

  // UI State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedMealForRecipe, setSelectedMealForRecipe] = useState<string | null>(null);
  const [toast, setToast] = useState({ show: false, message: '' });

  // Meal Actions
  const addMeal = (mealData: Omit<Meal, 'id'>) => {
    const newMeal: Meal = { ...mealData, id: generateId() };
    setFavorites([...favorites, newMeal]);
    setToast({ show: true, message: 'Refeição adicionada!' });
  };

  const updateMeal = (updatedMeal: Meal) => {
    setFavorites(favorites.map(m => m.id === updatedMeal.id ? updatedMeal : m));
    setToast({ show: true, message: 'Refeição atualizada!' });
  };

  const removeMeal = (id: string) => {
    setFavorites(favorites.filter(m => m.id !== id));
    setToast({ show: true, message: 'Refeição removida.' });
  };

  const handleGeneratePlan = () => {
    const currentMeals = Object.values(plan);
    if (currentMeals.length > 0) {
      setHistory({ lastWeekMeals: currentMeals });
    }

    const newPlan = generateSmartPlan(favorites, history.lastWeekMeals);
    setPlan(newPlan);
    setToast({ show: true, message: 'Novo plano gerado com sucesso!' });
  };

  const handleClearPlan = () => {
    if (window.confirm('Tem a certeza que deseja limpar o plano desta semana?')) {
      setPlan({});
      setToast({ show: true, message: 'Plano limpo.' });
    }
  };

  const updatePlanSlot = (day: string, type: 'Almoço' | 'Jantar', mealName: string) => {
    setPlan(prev => ({
      ...prev,
      [`${day}-${type}`]: mealName
    }));
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <Toast message={toast.message} show={toast.show} onClose={() => setToast({ ...toast, show: false })} />

      {/* Mobile Header */}
      <div className="md:hidden">
        <Header onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
      </div>

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 transition duration-200 ease-in-out
        z-30 md:w-80 bg-white shadow-xl md:shadow-none border-r border-gray-200
      `}>
        <Sidebar 
          favorites={favorites} 
          onAdd={addMeal}
          onUpdate={updateMeal}
          onRemove={removeMeal} 
          onClose={() => setIsSidebarOpen(false)}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Plano Semanal</h1>
              <p className="text-gray-500">Organize as suas refeições de forma inteligente.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={handleClearPlan}
                className="px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg font-medium transition-colors"
              >
                Limpar
              </button>
              <button 
                onClick={handleGeneratePlan}
                className="px-4 py-2 text-white bg-emerald-600 hover:bg-emerald-700 shadow-md rounded-lg font-medium transition-transform active:scale-95 flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                </svg>
                Gerar Plano Automático
              </button>
            </div>
          </div>

          <MealPlanner 
            plan={plan} 
            onUpdateSlot={updatePlanSlot} 
            onViewRecipe={setSelectedMealForRecipe}
            favorites={favorites}
          />
        </div>
      </main>

      {/* Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Recipe Modal */}
      {selectedMealForRecipe && (
        <RecipeModal 
          mealName={selectedMealForRecipe} 
          onClose={() => setSelectedMealForRecipe(null)} 
        />
      )}
    </div>
  );
};

export default App;