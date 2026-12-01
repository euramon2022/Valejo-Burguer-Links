import { MapPin, ChevronDown, ChevronUp, Share2, DollarSign, Search, ArrowLeft, User, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

function getStoreStatus() {
  const now = new Date();
  const brTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
  const hours = brTime.getHours();
  
  return hours >= 18 && hours < 24;
}

export default function App() {
  const [isOpen, setIsOpen] = useState(getStoreStatus());
  const [showHours, setShowHours] = useState(false);
  const [showCashback, setShowCashback] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsOpen(getStoreStatus());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Valejo Burguer',
          text: 'Peça já o seu!',
          url: window.location.href,
        });
      }
    } catch (error) {
      console.log('Erro ao compartilhar', error);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] font-sans text-neutral-800 pb-10 selection:bg-[#F8B812] selection:text-black">
      {/* Banner */}
      <div className="w-full bg-neutral-900 overflow-hidden">
        <img 
          src="https://i.imgur.com/Er6ncuW.png" 
          alt="Banner Valejo Burguer" 
          className="w-full h-[180px] sm:h-[220px] md:h-[280px] object-cover object-center opacity-90"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            if(target.src.includes('.png')) {
              target.src = "https://i.imgur.com/Er6ncuW.jpeg";
            }
          }}
        />
      </div>

      {/* Container Principal */}
      <div className="max-w-2xl mx-auto px-0 sm:px-6 -mt-10 md:-mt-14 relative z-10">
        <div className="bg-white sm:rounded-3xl rounded-t-3xl shadow-sm pt-14 pb-8 px-5 sm:px-8 flex flex-col items-center relative min-h-[500px]">
          
          {/* Logo */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full border-4 border-white bg-neutral-900 overflow-hidden shadow-md">
            <img
              src="https://i.imgur.com/cKiYKCX.png"
              alt="Valejo Burguer Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if(target.src.includes('.png')) {
                  target.src = "https://i.imgur.com/cKiYKCX.jpeg";
                }
              }}
            />
          </div>

          {/* Cabeçalho */}
          <h1 className="text-xl font-bold text-center text-neutral-900 tracking-wide uppercase">
            VALEJO BURGUER
          </h1>
          <div className="flex flex-col items-center gap-1.5 mt-2 text-sm text-neutral-600">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-neutral-700" />
              <span className="font-medium text-neutral-700">Florianópolis - SC</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-4 h-4 rounded-full bg-neutral-800 text-white flex items-center justify-center text-[10px] font-bold">$</span>
              <span>Pedido mínimo R$ 20,00</span>
            </div>
          </div>

          {/* Status e Horários Dropdown */}
          <div className="w-full mt-6 bg-[#F9FAFB] rounded-xl overflow-hidden border border-gray-100 transition-all duration-300">
            <button 
              onClick={() => setShowHours(!showHours)} 
              className="w-full px-4 py-3 flex items-center justify-between focus:outline-none focus:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-500' : 'bg-red-500'}`} />
                <span className={`text-sm font-medium ${isOpen ? 'text-green-600' : 'text-red-600'}`}>
                  {isOpen ? 'Aberto agora' : 'Fechado'}
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs text-neutral-500 font-medium">
                {showHours ? 'Fechar' : 'Ver horários'}
                {showHours ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </div>
            </button>
            
            <AnimatePresence>
              {showHours && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 py-4 bg-[#F9FAFB] border-t border-gray-100 text-sm">
                    <h3 className="font-semibold text-neutral-800 mb-3">Horários de funcionamento</h3>
                    <div className="space-y-3 text-neutral-600">
                      <div>
                        <p className="font-medium text-neutral-800">Segunda a Domingo</p>
                        <p>18:00 às 00:00</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Cashback Pill */}
          <button 
            onClick={() => setShowCashback(true)} 
            className="w-full mt-3 bg-green-50 text-green-700 rounded-xl px-4 py-3 flex items-center justify-between border border-green-100 hover:bg-green-100 transition-colors focus:outline-none focus:ring-2 focus:ring-green-200"
          >
            <div className="flex items-center gap-2">
              <div className="bg-green-100 p-1 rounded-full">
                <DollarSign className="w-4 h-4 text-green-600" />
              </div>
              <span className="text-sm font-medium">Receba 12% de volta!</span>
            </div>
            <div className="flex items-center gap-1 text-xs font-medium whitespace-nowrap">
              Saiba mais <ChevronDown className="w-4 h-4" />
            </div>
          </button>

          {/* Botões de Ação */}
          <div className="w-full flex flex-col gap-3 mt-6">
            <a 
              href="https://cardapio.ai/online/valejo-burguer" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#F8B812] hover:bg-[#e5a910] text-black font-bold py-3.5 rounded-xl flex items-center justify-center relative overflow-hidden transition-colors shadow-sm"
            >
              <span className="flex items-center gap-2 z-10">
                🍔 Ver cardápio
              </span>
            </a>
            
            <a 
              href="https://www.ifood.com.br/delivery/florianopolis-sc/valejo-burguer-hanburgueria-artesanal-ingleses-do-rio-vermelho/805f04c4-d1ff-4972-b7f1-b1c545f35fe1" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white hover:bg-gray-50 text-neutral-800 font-semibold py-3.5 rounded-xl border border-gray-200 flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <img src="https://cdn.simpleicons.org/ifood/EA1D2C" alt="iFood" className="w-5 h-5" />
              Pedir no iFood
            </a>

            <a 
              href="https://wa.me/5548991245203?text=Oi%20quero%20fazer%20meu%20pedido%20na%20Valejo%20Burguer..." 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white hover:bg-gray-50 text-neutral-800 font-semibold py-3.5 rounded-xl border border-gray-200 flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <img src="https://cdn.simpleicons.org/whatsapp/25D366" alt="WhatsApp" className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Modal Cashback */}
      <AnimatePresence>
        {showCashback && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setShowCashback(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl w-full max-w-sm p-8 flex flex-col items-center text-center shadow-xl relative"
            >
              <button 
                onClick={() => setShowCashback(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
              
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-3xl">
                💸
              </div>
              
              <h2 className="text-xl font-bold text-green-600 mb-4">Cashback 12%</h2>
              
              <p className="text-sm font-medium text-neutral-800 mb-2">
                Receba dinheiro de volta para usar nos próximos pedidos!
              </p>
              
              <p className="text-sm text-neutral-500 mb-8 leading-relaxed">
                Assim que o pedido é concluído, você recebe uma porcentagem como crédito para usar em sua próxima compra.
              </p>
              
              <button 
                onClick={() => setShowCashback(false)} 
                className="w-full bg-[#F8B812] hover:bg-[#e5a910] text-black font-bold py-3.5 rounded-xl text-sm uppercase tracking-wide transition-colors"
              >
                ENTENDIDO
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
