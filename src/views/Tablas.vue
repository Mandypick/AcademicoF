<template>
  <div v-if="gameState === 'setup'">
    <div class="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 p-2">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-4">
          <div class="flex justify-center items-center space-x-3 mb-3">
            <div class="text-4xl animate-bounce">🐯</div>
            <h1 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
              MultiplicaciónKids
            </h1>
            <div class="text-4xl animate-bounce" style="animation-delay: 0.5s">🦊</div>
          </div>
          <div class="flex justify-center space-x-3">
            <Zap class="text-yellow-500 w-6 h-6" />
            <Brain class="text-purple-500 w-6 h-6" />
            <Star class="text-blue-500 w-6 h-6" />
          </div>
        </div>

        <div class="bg-white rounded-3xl shadow-2xl p-8 min-h-[600px]">
          <h2 class="text-xl font-bold text-gray-800 mb-4 text-center">
            ¿Qué tablas quieres practicar?
          </h2>
          
          <div class="grid grid-cols-4 gap-3 mb-4">
            <button
              v-for="table in tables"
              :key="table"
              @click="toggleTable(table)"
              :class="[
                'p-3 rounded-xl font-bold text-sm transition-all duration-300 transform hover:scale-105',
                selectedTables.includes(table)
                  ? 'bg-gradient-to-r from-blue-400 to-blue-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              ]"
            >
              Tabla del {{ table }}
            </button>
          </div>

          <div class="flex justify-center space-x-3 mb-6">
            <button
              @click="selectAllTables"
              class="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300 text-sm"
            >
              Seleccionar todas
            </button>
            <button
              @click="clearAllTables"
              class="px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300 text-sm"
            >
              Quitar todas
            </button>
            <button
                @click="gameState = 'avatar'"
                class="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300 text-sm"
            >
                👤 Mi Avatar
            </button>
            <button
                @click="gameState = 'shop'"
                class="px-6 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300 text-sm"
            >
                🛍️ Tienda
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div class="flex items-center space-x-3">
              <div class="text-2xl">🎯</div>
              <div class="flex-1">
                <h3 class="text-lg font-bold text-gray-800 mb-2">Dificultad</h3>
                <div class="flex space-x-2">
                  <button
                    @click="difficulty = 'easy'"
                    :class="['flex-1 px-4 py-2 rounded-lg font-bold transition-all duration-300 text-sm', difficulty === 'easy' ? 'bg-gradient-to-r from-green-400 to-green-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']"
                  >
                    ✓ Fácil
                  </button>
                  <button
                    @click="difficulty = 'hard'"
                    :class="['flex-1 px-4 py-2 rounded-lg font-bold transition-all duration-300 text-sm', difficulty === 'hard' ? 'bg-gradient-to-r from-red-400 to-red-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']"
                  >
                    ⚡ Difícil
                  </button>
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3">
              <div class="text-2xl">🎮</div>
              <div class="flex-1">
                <h3 class="text-lg font-bold text-gray-800 mb-2">Tipo de Juego</h3>
                <div class="flex space-x-2">
                  <button
                    @click="gameType = 'correct-incorrect'"
                    :class="['flex-1 px-3 py-2 rounded-lg font-bold transition-all duration-300 text-xs', gameType === 'correct-incorrect' ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']"
                  >
                    ● Correcto / Incorrecto
                  </button>
                  <button
                    @click="gameType = 'multiple-choice'"
                    :class="['flex-1 px-3 py-2 rounded-lg font-bold transition-all duration-300 text-xs', gameType === 'multiple-choice' ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']"
                  >
                    ○ Elegir entre 3 opciones
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="text-center">
            <div class="flex justify-center items-center space-x-3">
              <div class="text-3xl">🚀</div>
              <button
                @click="startGame"
                class="px-10 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xl font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                ¡Comenzar juego!
              </button>
              <div class="text-3xl">🎉</div>
            </div>
          </div>

          <div v-if="stats.gamesPlayed > 0" class="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
            <div class="flex items-center justify-center space-x-2 mb-3">
              <div class="text-2xl">🎖️</div>
              <h3 class="text-lg font-bold text-purple-800">Nivel {{ stats.level }} - Matemático</h3>
            </div>
            
            <div class="mb-3">
              <div class="flex justify-between text-sm text-purple-700 mb-1">
                <span>XP: {{ stats.xp }}</span>
                <span>Siguiente nivel: {{ getXPForLevel(stats.level + 1) }}</span>
              </div>
              <div class="w-full bg-purple-200 rounded-full h-3">
                <div 
                  class="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
                  :style="{width: `${xpProgress}%`}"
                ></div>
              </div>
            </div>

            <div class="grid grid-cols-3 md:grid-cols-6 gap-2 text-center text-sm">
              <div class="bg-white rounded-lg p-2">
                <div class="font-bold text-blue-600">{{ stats.gamesPlayed }}</div>
                <div class="text-gray-600 text-xs">Juegos</div>
              </div>
              <div class="bg-white rounded-lg p-2">
                <div class="font-bold text-green-600">{{ stats.totalCorrect }}</div>
                <div class="text-gray-600 text-xs">Correctas</div>
              </div>
              <div class="bg-white rounded-lg p-2">
                <div class="font-bold text-yellow-600">{{ stats.totalCoins }}</div>
                <div class="text-gray-600 text-xs">Monedas</div>
              </div>
              <div class="bg-white rounded-lg p-2">
                <div class="font-bold text-purple-600">{{ stats.bestScore }}%</div>
                <div class="text-gray-600 text-xs">Mejor</div>
              </div>
              <div class="bg-white rounded-lg p-2">
                <div class="font-bold text-orange-600">{{ stats.maxStreak }}</div>
                <div class="text-gray-600 text-xs">Racha Max</div>
              </div>
               <div class="bg-white rounded-lg p-2">
                <div class="font-bold text-pink-600">Nivel {{ stats.level }}</div>
                <div class="text-gray-600 text-xs">Actual</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else-if="gameState === 'avatar'">
    <div class="min-h-screen bg-gradient-to-br from-green-100 via-blue-50 to-purple-100 p-2">
        <div class="max-w-6xl mx-auto">
          <div class="text-center mb-4">
            <div class="flex justify-center items-center space-x-3 mb-3">
              <div class="text-4xl animate-bounce">🎨</div>
              <h1 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-blue-600">
                Mi Avatar
              </h1>
              <div class="text-4xl animate-bounce" style="animation-delay: 0.5s">👤</div>
            </div>
          </div>

          <div class="bg-white rounded-3xl shadow-2xl p-8 min-h-[600px]">
            <div class="text-center mb-8">
              <div class="inline-block p-8 bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl">
                <div class="text-8xl mb-4 relative">
                  {{ avatar.skin }}
                  <div class="absolute -top-2 -right-2 text-4xl">{{ avatar.accessory }}</div>
                </div>
                <div class="text-6xl mb-2">{{ avatar.shirt }}</div>
                <div class="text-6xl mb-2">{{ avatar.pants }}</div>
                <div class="text-5xl mb-4">{{ avatar.shoes }}</div>
                <div v-if="avatar.vehicle" class="text-6xl mb-2">{{ avatar.vehicle }}</div>
                <div v-if="avatar.pet" class="text-5xl">{{ avatar.pet }}</div>
              </div>
            </div>

            <div class="text-center mb-6">
              <div class="flex justify-center items-center space-x-4 mb-4">
                <div class="flex items-center space-x-2">
                  <Trophy class="text-yellow-500 w-6 h-6" />
                  <span class="font-bold text-xl text-yellow-600">{{ stats.totalCoins }} monedas</span>
                </div>
                <div class="text-2xl">•</div>
                <div class="text-lg font-bold text-purple-600">Nivel {{ stats.level }}</div>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4 mb-6">
              <button
                @click="changeGender('boy')"
                :class="['p-4 rounded-xl font-bold text-lg transition-all duration-300', avatar.gender === 'boy' ? 'bg-gradient-to-r from-blue-400 to-blue-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']"
              >
                🧒 Niño
              </button>
              <button
                @click="changeGender('girl')"
                :class="['p-4 rounded-xl font-bold text-lg transition-all duration-300', avatar.gender === 'girl' ? 'bg-gradient-to-r from-pink-400 to-pink-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']"
              >
                👧 Niña
              </button>
            </div>

            <div class="flex justify-center space-x-4">
              <button
                @click="gameState = 'setup'"
                class="px-8 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white text-lg font-bold rounded-xl hover:shadow-lg transition-all duration-300"
              >
                🏠 Volver
              </button>
              <button
                @click="gameState = 'shop'"
                class="px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-lg font-bold rounded-xl hover:shadow-lg transition-all duration-300"
              >
                🛍️ Ir a Tienda
              </button>
            </div>
          </div>
        </div>
      </div>
  </div>

  <div v-else-if="gameState === 'shop'">
      <div class="min-h-screen bg-gradient-to-br from-yellow-100 via-orange-50 to-red-100 p-2 relative">
        <div class="max-w-6xl mx-auto">
          <div class="text-center mb-4">
            <div class="flex justify-center items-center space-x-3 mb-3">
              <div class="text-4xl animate-bounce">🛍️</div>
              <h1 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-red-600">
                Tienda Avatar
              </h1>
              <div class="text-4xl animate-bounce" style="animation-delay: 0.5s">💰</div>
            </div>
          </div>

          <div class="bg-white rounded-3xl shadow-2xl p-8 min-h-[600px]">
            <div class="text-center mb-6">
              <div class="flex justify-center items-center space-x-4">
                <div class="flex items-center space-x-2">
                  <Trophy class="text-yellow-500 w-8 h-8" />
                  <span class="font-bold text-2xl text-yellow-600">{{ stats.totalCoins }} monedas</span>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div v-for="[category, items] in Object.entries(shopItems)" :key="category" class="bg-blue-50 rounded-2xl p-4">
                <h3 class="text-xl font-bold text-blue-800 mb-4 text-center">
                    {{ category === 'shirts' ? '👕 Camisetas' : '' }}
                    {{ category === 'pants' ? '👖 Pantalones' : '' }}
                    {{ category === 'shoes' ? '👟 Zapatos' : '' }}
                    {{ category === 'accessories' ? '🎩 Accesorios' : '' }}
                    {{ category === 'vehicles' ? '🚗 Vehículos' : '' }}
                    {{ category === 'pets' ? '🐾 Mascotas' : '' }}
                </h3>
                <div class="space-y-3">
                  <div v-for="item in items" :key="item.id" class="flex items-center justify-between bg-white rounded-lg p-3">
                    <div class="flex items-center space-x-3">
                      <span class="text-3xl">{{ item.emoji }}</span>
                      <div>
                        <div class="font-bold text-sm">{{ item.name }}</div>
                        <div class="text-yellow-600 font-bold">{{ item.price }} 🪙</div>
                      </div>
                    </div>
                    <button
                      @click="buyItem(item, category)"
                      :disabled="purchasedItems.includes(item.id) || stats.totalCoins < item.price"
                      :class="[
                        'px-3 py-1 rounded-lg font-bold text-xs transition-all duration-300',
                        purchasedItems.includes(item.id)
                          ? 'bg-green-100 text-green-600 cursor-default'
                          : stats.totalCoins >= item.price
                          ? 'bg-blue-500 text-white hover:bg-blue-600'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      ]"
                    >
                      {{ purchasedItems.includes(item.id) ? '✓ Comprado' : 'Comprar' }}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex justify-center space-x-4 mt-8">
                <button
                    @click="gameState = 'avatar'"
                    class="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-lg font-bold rounded-xl hover:shadow-lg transition-all duration-300"
                >
                    👤 Ver Avatar
                </button>
                <button
                    @click="gameState = 'setup'"
                    class="px-8 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white text-lg font-bold rounded-xl hover:shadow-lg transition-all duration-300"
                >
                    🏠 Volver al Juego
                </button>
            </div>
          </div>

          <div v-if="showPurchaseAnimation" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 pointer-events-none">
            <div class="bg-gradient-to-r from-green-400 to-emerald-500 text-white p-8 rounded-3xl text-center animate-pulse">
              <div class="text-8xl mb-4">{{ showPurchaseAnimation }}</div>
              <div class="text-3xl font-bold mb-2">¡Compra exitosa!</div>
              <div class="text-xl">¡Ya puedes usar tu nuevo item!</div>
            </div>
          </div>
        </div>
      </div>
  </div>

  <div v-else-if="gameState === 'playing'">
      <div class="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 p-2 relative overflow-hidden">
        <div class="max-w-6xl mx-auto">
          <div class="bg-white rounded-3xl shadow-2xl p-8 min-h-[700px] relative">
            <div class="flex justify-between items-center mb-6">
              <div class="flex items-center space-x-3">
                <div class="flex items-center space-x-2 relative">
                  <Trophy class="text-yellow-500 w-6 h-6" />
                  <span class="font-bold text-lg">Monedas: {{ score.coins }}</span>
                  <div v-if="showCoins" class="fixed inset-0 pointer-events-none z-50">
                    <div
                      v-for="coin in coinsAnimation"
                      :key="coin.id"
                      class="absolute text-5xl"
                      :style="{
                        left: `calc(50% + ${coin.x}px)`,
                        bottom: '50px',
                        animation: `coinFlyToCounter 3s ease-out ${coin.delay}ms forwards`
                      }"
                    >
                      🪙
                    </div>
                  </div>
                </div>
                
                <div :class="['flex items-center space-x-1 px-3 py-1 rounded-full transition-all duration-300', currentStreak > 0 ? 'bg-orange-100 border-2 border-orange-300' : 'bg-gray-100', streakAnimation ? 'animate-pulse scale-110' : '']">
                  <span class="text-orange-500">🔥</span>
                  <span :class="['font-bold', currentStreak > 0 ? 'text-orange-600' : 'text-gray-500']">
                    Racha: {{ currentStreak }}
                  </span>
                </div>

                <div class="flex items-center space-x-2 px-3 py-1 bg-purple-100 rounded-full border-2 border-purple-300">
                  <span class="text-purple-500">⭐</span>
                  <span class="font-bold text-purple-600">Nivel {{ stats.level }}</span>
                  <div class="w-16 bg-purple-200 rounded-full h-2">
                    <div 
                      class="bg-purple-500 h-2 rounded-full transition-all duration-300"
                      :style="{width: `${xpProgress}%`}"
                    ></div>
                  </div>
                </div>
              </div>
              
              <div class="text-center flex items-center space-x-2">
                <div class="text-2xl animate-pulse">🐯</div>
                <h1 class="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
                  MultiplicaciónKids
                </h1>
                <div class="text-2xl animate-pulse" style="animation-delay: 1s">🦊</div>
              </div>

              <div class="flex space-x-3 text-sm">
                <div class="text-center">
                  <div class="flex items-center space-x-1">
                    <span class="text-green-600 font-bold">Correctas: {{ score.correct }}</span>
                    <span class="text-green-600">✓</span>
                  </div>
                </div>
                <div class="text-center">
                  <div class="flex items-center space-x-1">
                    <span class="text-red-600 font-bold">Incorrectas: {{ score.incorrect }}</span>
                    <span class="text-red-600">✗</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="text-center mb-8">
              <p class="text-xl font-semibold text-gray-700">
                Pregunta {{ questionNumber }} de {{ totalQuestions }}
              </p>
            </div>

            <div v-if="showFeedback" class="text-center">
              <div :class="[
                'text-4xl font-bold p-8 rounded-3xl relative',
                feedback.includes('Correcto') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              ]">
                {{ feedback }}
                <div v-if="streakAnimation" class="absolute -top-4 left-1/2 transform -translate-x-1/2 text-2xl animate-bounce">
                  🔥 ¡Racha de {{ currentStreak }}! 🔥
                </div>
              </div>
            </div>
            
            <template v-else-if="currentQuestion">
              <div class="bg-gradient-to-r from-cyan-400 to-blue-500 rounded-3xl p-12 mb-8 text-center">
                <div class="text-6xl font-bold text-white mb-4">
                  {{ currentQuestion.display }} = {{ gameType === 'correct-incorrect' ? currentQuestion.displayAnswer : '?' }}
                </div>
              </div>

              <div v-if="gameType === 'correct-incorrect'" class="flex justify-center space-x-8">
                <button
                  @click="handleAnswer(true)"
                  class="px-12 py-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-2xl font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  ¡Correcto! ✓
                </button>
                <button
                  @click="handleAnswer(false)"
                  class="px-12 py-6 bg-gradient-to-r from-red-500 to-pink-500 text-white text-2xl font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  ¡Incorrecto! ✗
                </button>
              </div>
              
              <div v-else class="flex justify-center space-x-4">
                <button
                  v-for="(option, index) in options"
                  :key="index"
                  @click="handleAnswer(null, option)"
                  class="flex-1 max-w-xs p-8 bg-gradient-to-r from-purple-400 to-pink-400 text-white text-3xl font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  {{ option }}
                </button>
              </div>
            </template>

            <div class="flex justify-center space-x-4 mt-8">
              <button
                @click="restartCurrentGame"
                class="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <RotateCcw class="w-5 h-5" />
                <span>Reiniciar</span>
              </button>
              <button
                @click="resetGame"
                class="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <Home class="w-5 h-5" />
                <span>Inicio</span>
              </button>
            </div>
          </div>
        </div>

        <div v-if="levelUpAnimation" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div class="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-8 rounded-3xl text-center animate-pulse">
            <div class="text-6xl mb-4">🎉</div>
            <div class="text-4xl font-bold mb-2">¡NIVEL {{ stats.level + 1 }}!</div>
            <div class="text-xl">¡Increíble progreso!</div>
          </div>
        </div>
      </div>
  </div>

  <div v-else-if="gameState === 'result'">
    <div class="min-h-screen bg-gradient-to-br from-yellow-100 via-orange-50 to-red-100 p-6">
        <div class="max-w-6xl mx-auto">
          <div class="bg-white rounded-3xl shadow-2xl p-8 text-center min-h-[600px]">
            <div class="flex justify-center items-center space-x-3 mb-4">
              <div class="text-4xl animate-bounce">🎉</div>
              <h1 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-600">
                ¡Juego Terminado!
              </h1>
              <div class="text-4xl animate-bounce" style="animation-delay: 0.5s">🏆</div>
            </div>
            
            <div class="mb-8">
              <div class="flex justify-center items-center space-x-4 mb-4">
                  <div class="text-3xl animate-pulse">🐯</div>
                  <Trophy class="w-24 h-24 text-yellow-500 mx-auto" />
                  <div class="text-3xl animate-pulse" style="animation-delay: 1s">🦊</div>
              </div>
              <div class="text-6xl font-bold text-gray-800 mb-4">{{ finalPercentage }}%</div>
              <div class="text-2xl text-gray-600">de respuestas correctas</div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div class="bg-green-100 rounded-2xl p-6">
                <div class="text-3xl font-bold text-green-700">{{ score.correct }}</div>
                <div class="text-green-600">Correctas ✓</div>
              </div>
              <div class="bg-red-100 rounded-2xl p-6">
                <div class="text-3xl font-bold text-red-700">{{ score.incorrect }}</div>
                <div class="text-red-600">Incorrectas ✗</div>
              </div>
              <div class="bg-yellow-100 rounded-2xl p-6">
                <div class="text-3xl font-bold text-yellow-700">{{ score.coins }}</div>
                <div class="text-yellow-600">Monedas 🪙</div>
              </div>
            </div>

            <div class="mb-6 p-4 bg-gray-50 rounded-xl">
              <div class="flex items-center justify-center space-x-2 mb-3">
                <div class="text-2xl">🏆</div>
                <h3 class="text-lg font-bold text-gray-800">Tu Progreso Total</h3>
              </div>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div class="bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg p-3">
                  <div class="text-2xl font-bold text-blue-600">{{ stats.gamesPlayed }}</div>
                  <div class="text-blue-700 text-sm">Juegos Jugados</div>
                </div>
                <div class="bg-gradient-to-r from-green-100 to-green-200 rounded-lg p-3">
                  <div class="text-2xl font-bold text-green-600">{{ stats.totalCorrect }}</div>
                  <div class="text-green-700 text-sm">Total Correctas</div>
                </div>
                <div class="bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-lg p-3">
                  <div class="text-2xl font-bold text-yellow-600">{{ stats.totalCoins }}</div>
                  <div class="text-yellow-700 text-sm">Total Monedas</div>
                </div>
                <div class="bg-gradient-to-r from-purple-100 to-purple-200 rounded-lg p-3">
                  <div class="text-2xl font-bold text-purple-600">Nivel {{ stats.level }}</div>
                  <div class="text-purple-700 text-sm">Actual</div>
                </div>
              </div>

              <div class="mt-4">
                <div class="flex justify-between text-sm text-gray-600 mb-1">
                  <span>XP: {{ stats.xp }}</span>
                  <span>Siguiente nivel: {{ getXPForLevel(stats.level + 1) }}</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-4">
                  <div 
                    class="bg-gradient-to-r from-purple-500 to-pink-500 h-4 rounded-full transition-all duration-500 flex items-center justify-center"
                    :style="{width: `${xpProgress}%`}"
                  >
                    <span class="text-white text-xs font-bold">{{ Math.round(xpProgress) }}%</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex justify-center space-x-6">
              <button
                @click="restartCurrentGame"
                class="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xl font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Jugar de nuevo
              </button>
              <button
                @click="resetGame"
                class="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xl font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Cambiar configuración
              </button>
            </div>
          </div>
        </div>
      </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch, computed } from 'vue';
import { Trophy, RotateCcw, Star, Zap, Brain, Home } from 'lucide-vue-next';

const gameState = ref('setup');
const selectedTables = ref([1, 2, 3, 4, 5, 6, 7, 8, 9]);
const difficulty = ref('easy');
const gameType = ref('correct-incorrect');
const currentQuestion = ref(null);
const score = reactive({ correct: 0, incorrect: 0, coins: 0 });
const questionNumber = ref(1);
const totalQuestions = ref(10);
const options = ref([]);
const feedback = ref('');
const showFeedback = ref(false);
const showCoins = ref(false);
const coinsAnimation = ref([]);
const streakAnimation = ref(false);
const levelUpAnimation = ref(false);
const currentStreak = ref(0);

const stats = reactive({
  gamesPlayed: 0,
  totalCorrect: 0,
  totalIncorrect: 0,
  totalCoins: 0,
  bestScore: 0,
  streak: 0,
  maxStreak: 0,
  level: 1,
  xp: 0
});

const avatar = reactive({
  gender: 'boy',
  skin: '🧒',
  shirt: '👕',
  pants: '👖',
  shoes: '👟',
  accessory: '',
  vehicle: '',
  pet: ''
});

const purchasedItems = ref([]);
const showPurchaseAnimation = ref('');

const shopItems = {
    shirts: [
      { id: 'shirt1', emoji: '👕', name: 'Camiseta Azul', price: 30 },
      { id: 'shirt2', emoji: '👔', name: 'Camisa Elegante', price: 50 },
      { id: 'shirt3', emoji: '🎽', name: 'Camiseta Deportiva', price: 40 },
      { id: 'shirt4', emoji: '🥼', name: 'Bata de Laboratorio', price: 60 }
    ],
    pants: [
      { id: 'pants1', emoji: '👖', name: 'Jeans Clásicos', price: 35 },
      { id: 'pants2', emoji: '🩳', name: 'Shorts Deportivos', price: 25 },
      { id: 'pants3', emoji: '👗', name: 'Vestido Bonito', price: 55 }
    ],
    shoes: [
      { id: 'shoes1', emoji: '👟', name: 'Tenis Deportivos', price: 40 },
      { id: 'shoes2', emoji: '👠', name: 'Zapatos Elegantes', price: 50 },
      { id: 'shoes3', emoji: '🥾', name: 'Botas de Aventura', price: 60 }
    ],
    accessories: [
      { id: 'acc1', emoji: '🎩', name: 'Sombrero Elegante', price: 45 },
      { id: 'acc2', emoji: '🧢', name: 'Gorra Deportiva', price: 30 },
      { id: 'acc3', emoji: '👓', name: 'Lentes Geniales', price: 35 },
      { id: 'acc4', emoji: '🎀', name: 'Moño Bonito', price: 25 }
    ],
    vehicles: [
      { id: 'veh1', emoji: '🚲', name: 'Bicicleta', price: 100 },
      { id: 'veh2', emoji: '🛴', name: 'Scooter', price: 150 },
      { id: 'veh3', emoji: '🏍️', name: 'Motocicleta', price: 250 },
      { id: 'veh4', emoji: '🚗', name: 'Carro Genial', price: 400 }
    ],
    pets: [
      { id: 'pet1', emoji: '🐶', name: 'Perrito Fiel', price: 80 },
      { id: 'pet2', emoji: '🐱', name: 'Gatito Tierno', price: 75 },
      { id: 'pet3', emoji: '🐹', name: 'Hámster Adorable', price: 60 },
      { id: 'pet4', emoji: '🐦', name: 'Pajarito Cantor', price: 70 }
    ]
};

const tables = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const xpProgress = computed(() => {
    const currentLevelXP = getXPForLevel(stats.level);
    const nextLevelXP = getXPForLevel(stats.level + 1);
    const progress = ((stats.xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
    return Math.max(0, Math.min(100, progress));
});

const finalPercentage = computed(() => {
    return Math.round((score.correct / totalQuestions.value) * 100);
});

onMounted(() => {
  const savedStats = JSON.parse(localStorage.getItem('multiplicationStats'));
  if (savedStats) {
    Object.assign(stats, savedStats);
  }
  const savedAvatar = JSON.parse(localStorage.getItem('multiplicationAvatar'));
  if (savedAvatar) {
    Object.assign(avatar, savedAvatar);
  }
  const savedPurchases = JSON.parse(localStorage.getItem('multiplicationPurchases'));
  if (savedPurchases) {
    purchasedItems.value = savedPurchases;
  }
});

const saveStats = (newStats) => {
  localStorage.setItem('multiplicationStats', JSON.stringify(newStats));
  Object.assign(stats, newStats);
};

const saveAvatar = (newAvatar) => {
  localStorage.setItem('multiplicationAvatar', JSON.stringify(newAvatar));
  Object.assign(avatar, newAvatar);
};

const savePurchases = (newPurchases) => {
    localStorage.setItem('multiplicationPurchases', JSON.stringify(newPurchases));
    purchasedItems.value = newPurchases;
};

const calculateLevel = (xp) => {
  return Math.floor(xp / 50) + 1;
};

const getXPForLevel = (level) => {
  return (level - 1) * 50;
};

const buyItem = (item, category) => {
    if (stats.totalCoins >= item.price && !purchasedItems.value.includes(item.id)) {
        const newStats = { ...stats, totalCoins: stats.totalCoins - item.price };
        saveStats(newStats);
        
        const newPurchases = [...purchasedItems.value, item.id];
        savePurchases(newPurchases);
        
        const newAvatar = { ...avatar };
        if (category === 'shirts') newAvatar.shirt = item.emoji;
        else if (category === 'pants') newAvatar.pants = item.emoji;
        else if (category === 'shoes') newAvatar.shoes = item.emoji;
        else if (category === 'accessories') newAvatar.accessory = item.emoji;
        else if (category === 'vehicles') newAvatar.vehicle = item.emoji;
        else if (category === 'pets') newAvatar.pet = item.emoji;
        saveAvatar(newAvatar);
        
        showPurchaseAnimation.value = item.emoji;
        setTimeout(() => { showPurchaseAnimation.value = '' }, 2000);
    }
};

const changeGender = (gender) => {
    const newAvatar = { ...avatar, gender: gender, skin: gender === 'boy' ? '🧒' : '👧' };
    saveAvatar(newAvatar);
};

const toggleTable = (table) => {
  const index = selectedTables.value.indexOf(table);
  if (index > -1) {
    selectedTables.value.splice(index, 1);
  } else {
    selectedTables.value.push(table);
  }
};

const selectAllTables = () => {
  selectedTables.value = [...tables];
};

const clearAllTables = () => {
  selectedTables.value = [];
};

const generateQuestion = () => {
  if (selectedTables.value.length === 0) return;
  
  const table = selectedTables.value[Math.floor(Math.random() * selectedTables.value.length)];
  const multiplier = Math.floor(Math.random() * 10) + 1;
  const correctAnswer = table * multiplier;
  
  let displayAnswer = correctAnswer;
  let isCorrectDisplay = true;
  
  if (gameType.value === 'correct-incorrect') {
    if (Math.random() < 0.5) {
      isCorrectDisplay = false;
      if (difficulty.value === 'easy') {
        const variation = Math.floor(Math.random() * 30) + 15;
        displayAnswer = correctAnswer + variation;
      } else {
        const variation = Math.floor(Math.random() * 8) + 1;
        displayAnswer = Math.random() > 0.5 ? correctAnswer + variation : correctAnswer - variation;
        if (displayAnswer <= 0) displayAnswer = correctAnswer + variation;
      }
    }
  }
  
  const question = {
    table,
    multiplier,
    correctAnswer,
    displayAnswer,
    isCorrectDisplay,
    display: `${table} × ${multiplier}`
  };

  if (gameType.value === 'multiple-choice') {
    generateOptions(correctAnswer);
  }
  currentQuestion.value = question;
};

const generateOptions = (correctAnswer) => {
  const optionsArray = [correctAnswer];
  while (optionsArray.length < 3) {
    let wrongAnswer;
    if (difficulty.value === 'easy') {
      wrongAnswer = correctAnswer + Math.floor(Math.random() * 20) + 10;
    } else {
      const variation = Math.floor(Math.random() * 6) + 1;
      wrongAnswer = Math.random() > 0.5 ? correctAnswer + variation : correctAnswer - variation;
      if (wrongAnswer <= 0) wrongAnswer = correctAnswer + variation;
    }
    if (!optionsArray.includes(wrongAnswer) && wrongAnswer > 0) {
      optionsArray.push(wrongAnswer);
    }
  }
  options.value = optionsArray.sort(() => Math.random() - 0.5);
};

const handleAnswer = (isCorrect, selectedAnswer = null) => {
  let correct;
  if (gameType.value === 'correct-incorrect') {
    correct = (isCorrect && currentQuestion.value.isCorrectDisplay) || (!isCorrect && !currentQuestion.value.isCorrectDisplay);
  } else {
    correct = selectedAnswer === currentQuestion.value.correctAnswer;
  }

  const coinsEarned = correct ? (difficulty.value === 'hard' ? 2 : 1) : 0;
  const xpEarned = correct ? (difficulty.value === 'hard' ? 15 : 10) : 0;
  const newStreak = correct ? currentStreak.value + 1 : 0;

  const currentLevel = calculateLevel(stats.xp);
  const newXP = stats.xp + xpEarned;
  const newLevel = calculateLevel(newXP);
  const leveledUp = newLevel > currentLevel;

  if (correct) {
    score.correct++;
  } else {
    score.incorrect++;
  }
  score.coins += coinsEarned;
  currentStreak.value = newStreak;

  if (correct && coinsEarned > 0) {
    const newCoins = [];
    for (let i = 0; i < coinsEarned * 3; i++) {
      newCoins.push({
        id: Date.now() + i,
        x: Math.random() * 300 - 150,
        delay: i * 150
      });
    }
    coinsAnimation.value = newCoins;
    showCoins.value = true;
    setTimeout(() => {
      showCoins.value = false;
      coinsAnimation.value = [];
    }, 4000);
  }

  if (newStreak > 0 && newStreak % 3 === 0) {
    streakAnimation.value = true;
    setTimeout(() => { streakAnimation.value = false; }, 1500);
  }

  if (leveledUp) {
    levelUpAnimation.value = true;
    setTimeout(() => { levelUpAnimation.value = false; }, 3000);
  }

  const tempStats = {
    ...stats,
    xp: newXP,
    level: newLevel,
    streak: newStreak,
    maxStreak: Math.max(stats.maxStreak, newStreak)
  };
  
  feedback.value = correct ? '¡Correcto! 🎉' : `Incorrecto. La respuesta era ${currentQuestion.value.correctAnswer}`;
  showFeedback.value = true;

  setTimeout(() => {
    showFeedback.value = false;
    if (questionNumber.value < totalQuestions.value) {
      questionNumber.value++;
      generateQuestion();
    } else {
      finishGame(tempStats);
    }
  }, 1500);
};

const finishGame = (tempStats = null) => {
  const percentage = Math.round((score.correct / totalQuestions.value) * 100);
  const xpEarned = score.correct * (difficulty.value === 'hard' ? 15 : 10);
  const finalStats = tempStats || stats;
  
  const newStats = {
    ...finalStats,
    gamesPlayed: finalStats.gamesPlayed + 1,
    totalCorrect: finalStats.totalCorrect + score.correct,
    totalIncorrect: finalStats.totalIncorrect + score.incorrect,
    totalCoins: finalStats.totalCoins + score.coins,
    bestScore: Math.max(finalStats.bestScore, percentage),
    streak: currentStreak.value,
    maxStreak: Math.max(finalStats.maxStreak, currentStreak.value),
    xp: finalStats.xp + xpEarned,
    level: calculateLevel(finalStats.xp + xpEarned)
  };
  saveStats(newStats);
  gameState.value = 'result';
};

const startGame = () => {
  if (selectedTables.value.length === 0) {
    alert('Por favor selecciona al menos una tabla');
    return;
  }
  gameState.value = 'playing';
  Object.assign(score, { correct: 0, incorrect: 0, coins: 0 });
  questionNumber.value = 1;
  currentStreak.value = 0;
  showFeedback.value = false;
  generateQuestion();
};

const resetGame = () => {
  gameState.value = 'setup';
  currentQuestion.value = null;
  Object.assign(score, { correct: 0, incorrect: 0, coins: 0 });
  questionNumber.value = 1;
  feedback.value = '';
  showFeedback.value = false;
  currentStreak.value = 0;
};

const restartCurrentGame = () => {
  gameState.value = 'playing';
  Object.assign(score, { correct: 0, incorrect: 0, coins: 0 });
  questionNumber.value = 1;
  currentStreak.value = 0;
  feedback.value = '';
  showFeedback.value = false;
  generateQuestion();
};

watch(gameState, (newGameState) => {
  if (newGameState === 'playing' && currentQuestion.value === null) {
    generateQuestion();
  }
});
</script>

<style scoped>
@keyframes coinFlyToCounter {
  0% {
    transform: translateY(0px) scale(1) rotate(0deg);
    opacity: 1;
  }
  25% {
    transform: translateY(-100px) scale(1.3) rotate(180deg);
    opacity: 1;
  }
  50% {
    transform: translateY(-200px) scale(1.5) rotate(360deg);
    opacity: 1;
  }
  75% {
    transform: translateY(-400px) translateX(-200px) scale(1.2) rotate(540deg);
    opacity: 0.8;
  }
  100% {
    transform: translateY(-600px) translateX(-400px) scale(0.3) rotate(720deg);
    opacity: 0;
  }
}
</style>