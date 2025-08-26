import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Composant pour afficher un jour du calendrier
const CalendarDay: React.FC<{
  day: number;
  isToday?: boolean;
  hasEvent?: boolean;
  isCurrentMonth?: boolean;
  onClick?: () => void;
}> = ({ day, isToday = false, hasEvent = false, isCurrentMonth = true, onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        h-10 w-10 rounded-full flex items-center justify-center cursor-pointer
        ${isToday ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' : ''}
        ${hasEvent && !isToday ? 'bg-blue-100 text-blue-800 font-medium' : ''}
        ${!isCurrentMonth ? 'text-gray-400' : 'text-gray-800'}
      `}
    >
      {day}
      {hasEvent && !isToday && (
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"></div>
      )}
    </motion.div>
  );
};

// Données mockées d'événements pour le calendrier
const mockEvents = [
  {
    id: 1,
    title: "Réunion avec Marketing",
    date: "2025-08-26",
    time: "10:00 - 11:30",
    status: "confirmed",
    participants: ["Julie Dubois", "Marc Laurent"],
    type: "Visioconférence"
  },
  {
    id: 2,
    title: "Présentation commerciale",
    date: "2025-08-27",
    time: "14:00 - 15:00",
    status: "confirmed",
    participants: ["Sophie Martin", "Thomas Dupont"],
    type: "Présentiel"
  },
  {
    id: 3,
    title: "Entretien candidat",
    date: "2025-08-28",
    time: "11:00 - 12:00",
    status: "pending",
    participants: ["Alexandre Petit"],
    type: "Visioconférence"
  },
  {
    id: 4,
    title: "Point d'équipe hebdomadaire",
    date: "2025-08-29",
    time: "09:30 - 10:30",
    status: "confirmed",
    participants: ["Équipe Développement"],
    type: "Visioconférence"
  }
];

// Fonction pour générer le calendrier du mois actuel
const generateCalendarDays = () => {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  
  // Premier jour du mois actuel
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  
  // Dernier jour du mois actuel
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  
  // Jours du mois précédent à afficher
  const startingDayOfWeek = firstDayOfMonth.getDay() === 0 ? 6 : firstDayOfMonth.getDay() - 1;
  
  // Tableau pour stocker tous les jours à afficher
  const calendarDays: { day: number; month: 'prev' | 'current' | 'next' }[] = [];
  
  // Ajouter les jours du mois précédent
  if (startingDayOfWeek > 0) {
    const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();
    for (let i = prevMonthLastDay - startingDayOfWeek + 1; i <= prevMonthLastDay; i++) {
      calendarDays.push({ day: i, month: 'prev' });
    }
  }
  
  // Ajouter les jours du mois actuel
  for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
    calendarDays.push({ day: i, month: 'current' });
  }
  
  // Ajouter les jours du mois suivant pour compléter les semaines
  const daysNeededFromNextMonth = 42 - calendarDays.length;
  for (let i = 1; i <= daysNeededFromNextMonth; i++) {
    calendarDays.push({ day: i, month: 'next' });
  }
  
  return calendarDays;
};

// Jours de la semaine pour l'en-tête du calendrier
const daysOfWeek = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

const Calendar: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<number | null>(new Date().getDate());
  const [selectedDate] = useState(new Date());
  const calendarDays = generateCalendarDays();
  const today = new Date().getDate();
  
  // Filtrer les événements pour le jour sélectionné
  const eventsForSelectedDay = mockEvents.filter(
    event => parseInt(event.date.split('-')[2]) === selectedDay
  );

  return (
    <section id="calendrier" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Intégration Calendrier
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600"
          >
            Gérez facilement votre emploi du temps avec notre assistant IA qui organise et rappelle vos rendez-vous via WhatsApp.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">
                {selectedDate.toLocaleString('fr-FR', { month: 'long', year: 'numeric' })}
              </h3>
              <div className="flex space-x-2">
                <button className="p-2 rounded-full hover:bg-gray-100">
                  <svg className="w-5 h-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                <button className="p-2 rounded-full hover:bg-gray-100">
                  <svg className="w-5 h-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-4">
              {daysOfWeek.map(day => (
                <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((calendarDay, index) => (
                <div key={index} className="text-center py-1 relative">
                  <CalendarDay
                    day={calendarDay.day}
                    isToday={calendarDay.day === today && calendarDay.month === 'current'}
                    hasEvent={mockEvents.some(
                      event => 
                        parseInt(event.date.split('-')[2]) === calendarDay.day && 
                        calendarDay.month === 'current'
                    )}
                    isCurrentMonth={calendarDay.month === 'current'}
                    onClick={() => {
                      if (calendarDay.month === 'current') {
                        setSelectedDay(calendarDay.day);
                      }
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-gray-800">Prochains rendez-vous</h4>
                <button className="text-sm text-blue-600 hover:underline font-medium">
                  Voir tout
                </button>
              </div>

              <div className="space-y-3">
                {mockEvents.slice(0, 3).map((event) => (
                  <motion.div
                    key={event.id}
                    whileHover={{ x: 4 }}
                    className="p-3 rounded-lg border border-gray-100 hover:bg-blue-50 hover:border-blue-100 transition-colors cursor-pointer"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-medium text-gray-800">{event.title}</h5>
                        <p className="text-sm text-gray-500">
                          {event.date.split('-')[2]} {selectedDate.toLocaleString('fr-FR', { month: 'long' })} • {event.time}
                        </p>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${event.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {event.status === 'confirmed' ? 'Confirmé' : 'En attente'}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 h-full">
              <div className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">
                    Détails du {selectedDay} {selectedDate.toLocaleString('fr-FR', { month: 'long' })}
                  </h3>
                  <button className="p-2 rounded-full hover:bg-white/10">
                    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-6">
                {eventsForSelectedDay.length > 0 ? (
                  <div className="space-y-6">
                    {eventsForSelectedDay.map((event) => (
                      <div key={event.id} className="pb-6 border-b border-gray-100">
                        <div className="flex justify-between">
                          <h4 className="text-lg font-bold text-gray-800">{event.title}</h4>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${event.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {event.status === 'confirmed' ? 'Confirmé' : 'En attente'}
                          </span>
                        </div>
                        
                        <div className="mt-4 space-y-3">
                          <div className="flex items-start">
                            <svg className="w-5 h-5 text-gray-500 mr-3 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                            </svg>
                            <div>
                              <p className="text-sm text-gray-800 font-medium">Horaire</p>
                              <p className="text-sm text-gray-600">{event.time}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start">
                            <svg className="w-5 h-5 text-gray-500 mr-3 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                            </svg>
                            <div>
                              <p className="text-sm text-gray-800 font-medium">Participants</p>
                              <p className="text-sm text-gray-600">{event.participants.join(', ')}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start">
                            <svg className="w-5 h-5 text-gray-500 mr-3 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            <div>
                              <p className="text-sm text-gray-800 font-medium">Type</p>
                              <p className="text-sm text-gray-600">{event.type}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-6 flex space-x-3">
                          <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-medium">
                            Envoyer un rappel
                          </button>
                          <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-50">
                            Modifier
                          </button>
                        </div>
                      </div>
                    ))}

                    <div className="mt-4 text-center">
                      <button className="text-blue-600 font-medium hover:underline">
                        + Ajouter un nouvel événement
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="py-10 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
                      <svg className="w-8 h-8 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h4 className="text-lg font-medium text-gray-800">Aucun événement prévu</h4>
                    <p className="mt-2 text-gray-600">Aucun rendez-vous n'est prévu pour cette journée.</p>
                    <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700">
                      Planifier un rendez-vous
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-gray-600 max-w-3xl mx-auto mb-8"
          >
            Notre agent IA WhatsApp s'intègre parfaitement avec Google Calendar et Microsoft Outlook pour une gestion complète de votre emploi du temps, sans jamais quitter WhatsApp.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <img src="https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=40&q=80" alt="Google Calendar" className="h-10 object-contain" />
            <img src="https://images.unsplash.com/photo-1614680376739-414d95ff43df?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=40&q=80" alt="Microsoft Outlook" className="h-10 object-contain" />
            <img src="https://images.unsplash.com/photo-1614680376408-81e91ffe3db7?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=40&q=80" alt="WhatsApp Business" className="h-10 object-contain" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Calendar;
