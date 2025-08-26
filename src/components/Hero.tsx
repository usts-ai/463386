import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section 
      id="accueil" 
      className="pt-28 pb-20 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 md:pr-10 mb-10 md:mb-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                <span className="text-gray-800">Votre </span>
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Assistant Intelligent
                </span>
                <span className="text-gray-800"> sur WhatsApp</span>
              </h1>
              
              <p className="text-lg text-gray-600 mb-8">
                Découvrez notre agent conversationnel alimenté par l'intelligence artificielle 
                qui répond automatiquement aux messages et gère votre calendrier, le tout via 
                WhatsApp Business.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-medium text-lg shadow-lg shadow-blue-400/20"
                >
                  Démarrer gratuitement
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white border border-gray-200 text-gray-800 px-8 py-3 rounded-full font-medium text-lg shadow-md"
                >
                  Voir la démo
                </motion.button>
              </div>
              
              <div className="mt-10 flex items-center">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <img 
                      key={i}
                      src={`https://images.unsplash.com/photo-${1570295999919 + i}-56ceb5ecca61?auto=format&fit=crop&w=80&h=80&q=80`} 
                      alt={`Utilisateur ${i}`}
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
                <div className="ml-4">
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                        />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">Plus de 2 000 utilisateurs satisfaits</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="relative">
              <div className="absolute -left-4 -top-4 w-20 h-20 bg-blue-400 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-purple-400 rounded-full opacity-20 animate-pulse"></div>
              
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                <div className="py-2 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <p className="text-xs font-medium">WhatsBot Assistant</p>
                  <div></div>
                </div>
                <div className="p-4 bg-gray-50">
                  {/* Chat interface mockup */}
                  <div className="flex flex-col space-y-3">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 bg-blue-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold text-sm">
                        W
                      </div>
                      <div className="ml-3 bg-white rounded-lg p-3 shadow-sm max-w-xs">
                        <p className="text-sm text-gray-800">Bonjour ! Je suis WhatsBot, votre assistant IA. Comment puis-je vous aider aujourd'hui ?</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start justify-end">
                      <div className="mr-3 bg-blue-600 rounded-lg p-3 shadow-sm max-w-xs">
                        <p className="text-sm text-white">J'aimerais prendre un rendez-vous pour demain à 15h</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="flex-shrink-0 bg-blue-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold text-sm">
                        W
                      </div>
                      <div className="ml-3 bg-white rounded-lg p-3 shadow-sm max-w-xs">
                        <p className="text-sm text-gray-800">J'ai vérifié votre calendrier. Demain à 15h est disponible. Souhaitez-vous confirmer ce rendez-vous ?</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start justify-end">
                      <div className="mr-3 bg-blue-600 rounded-lg p-3 shadow-sm max-w-xs">
                        <p className="text-sm text-white">Oui, je confirme</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="flex-shrink-0 bg-blue-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold text-sm">
                        W
                      </div>
                      <div className="ml-3 bg-white rounded-lg p-3 shadow-sm max-w-xs">
                        <p className="text-sm text-gray-800">Parfait ! J'ai ajouté le rendez-vous à votre calendrier pour demain à 15h. Vous recevrez une notification de rappel 30 minutes avant.</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 relative">
                    <input 
                      type="text" 
                      placeholder="Écrivez votre message..."
                      className="w-full p-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
                    />
                    <button className="absolute right-2 top-2 bg-blue-600 text-white p-2 rounded-full">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              
              <motion.div
                className="absolute -right-10 -bottom-10 w-20 h-20 bg-yellow-300 rounded-full opacity-20"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
