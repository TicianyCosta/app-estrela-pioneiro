import React, { useState } from 'react';
import { 
  ShoppingBasket, 
  PlusCircle, 
  List, 
  Home, 
  Trash2, 
  CheckCircle, 
  TrendingUp,
  Package,
  Search,
  Menu,
  CreditCard,
  Banknote,
  QrCode,
  PieChart,
  Pencil, 
  Save,   
  X       
} from 'lucide-react';

// Dados iniciais
const initialProducts = [
  { id: 1, name: 'Banana Prata', price: 5.99, unit: 'kg', icon: '🍌', color: 'bg-yellow-100' },
  { id: 2, name: 'Tomate', price: 8.50, unit: 'kg', icon: '🍅', color: 'bg-red-100' },
  { id: 3, name: 'Alface Crespa', price: 3.00, unit: 'un', icon: '🥬', color: 'bg-green-100' },
  { id: 4, name: 'Batata Inglesa', price: 6.90, unit: 'kg', icon: '🥔', color: 'bg-orange-100' },
  { id: 5, name: 'Cenoura', price: 4.50, unit: 'kg', icon: '🥕', color: 'bg-orange-200' },
  { id: 6, name: 'Maçã Fuji', price: 9.90, unit: 'kg', icon: '🍎', color: 'bg-red-200' },
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [salesHistory, setSalesHistory] = useState([]);
  
  // Estados para formulário de PRODUTO (Estoque)
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdUnit, setNewProdUnit] = useState('kg');
  const [editingProductId, setEditingProductId] = useState(null); 

  // Estados para edição de ITEM NO CARRINHO (Venda)
  const [editingCartItem, setEditingCartItem] = useState(null); 
  const [editItemPrice, setEditItemPrice] = useState(''); 
  const [editItemQty, setEditItemQty] = useState('');   

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('money');

  // --- Lógica de Venda ---

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.qty), 0).toFixed(2);
  };

  const finalizeSale = () => {
    if (cart.length === 0) return;
    
    const total = calculateTotal();
    const newSale = {
      id: Date.now(),
      date: new Date().toLocaleDateString('pt-BR'),
      time: new Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'}),
      total: total,
      items: cart.length,
      method: selectedPaymentMethod
    };

    setSalesHistory([newSale, ...salesHistory]);
    setCart([]);
    setSelectedPaymentMethod('money');
    alert('Venda registrada com sucesso!');
    setCurrentScreen('home');
  };

  // --- Lógica de Edição no Carrinho ---

  const openEditCartItem = (item) => {
    setEditingCartItem(item);
    setEditItemPrice(item.price.toString());
    setEditItemQty(item.qty.toString());
  };

  const saveCartItemEdit = () => {
    if (!editingCartItem) return;
    const newPrice = parseFloat(editItemPrice.replace(',', '.'));
    const newQty = parseFloat(editItemQty.replace(',', '.'));

    if (isNaN(newPrice) || isNaN(newQty) || newQty <= 0) return;

    setCart(cart.map(item => 
      item.id === editingCartItem.id 
        ? { ...item, price: newPrice, qty: newQty } 
        : item
    ));
    setEditingCartItem(null);
  };

  // --- Lógica de Estoque ---

  const handleSaveProduct = () => {
    if (!newProdName || !newProdPrice) return;
    const priceNumber = parseFloat(newProdPrice.replace(',', '.'));
    if (isNaN(priceNumber)) return;

    if (editingProductId) {
      setProducts(products.map(p => 
        p.id === editingProductId 
          ? { ...p, name: newProdName, price: priceNumber, unit: newProdUnit }
          : p
      ));
      setEditingProductId(null);
      alert('Produto atualizado!');
    } else {
      const newProduct = {
        id: Date.now(),
        name: newProdName,
        price: priceNumber,
        unit: newProdUnit,
        icon: '📦',
        color: 'bg-gray-100'
      };
      setProducts([newProduct, ...products]);
      alert('Produto cadastrado!');
    }

    setNewProdName('');
    setNewProdPrice('');
    setNewProdUnit('kg');
  };

  const startEditingProduct = (product) => {
    setEditingProductId(product.id);
    setNewProdName(product.name);
    setNewProdPrice(product.price.toString());
    setNewProdUnit(product.unit);
  };

  const cancelProductEdit = () => {
    setEditingProductId(null);
    setNewProdName('');
    setNewProdPrice('');
    setNewProdUnit('kg');
  };

  // --- Telas ---

  const HomeScreen = () => (
    <div className="flex flex-col gap-6 p-4 pt-8 pb-24">
      <div className="bg-green-600 p-6 rounded-2xl shadow-lg text-white">
        <h2 className="text-sm opacity-90">Bem-vinda,</h2>
        <h1 className="text-2xl font-bold">Anna Maria</h1>
        <p className="text-xs mt-1 opacity-80">Estrela do Pioneiro</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => setCurrentScreen('pos')}
          className="bg-white p-6 rounded-xl shadow-sm flex flex-col items-center justify-center gap-3 border border-gray-100 active:bg-green-50"
        >
          <div className="bg-green-100 p-3 rounded-full text-green-600">
            <ShoppingBasket size={32} />
          </div>
          <span className="font-semibold text-gray-700">Nova Venda</span>
        </button>

        <button 
          onClick={() => setCurrentScreen('products')}
          className="bg-white p-6 rounded-xl shadow-sm flex flex-col items-center justify-center gap-3 border border-gray-100 active:bg-green-50"
        >
          <div className="bg-blue-100 p-3 rounded-full text-blue-600">
            <Package size={32} />
          </div>
          <span className="font-semibold text-gray-700">Estoque</span>
        </button>

        <button 
          onClick={() => setCurrentScreen('history')}
          className="bg-white p-6 rounded-xl shadow-sm flex flex-col items-center justify-center gap-3 border border-gray-100 active:bg-green-50"
        >
          <div className="bg-purple-100 p-3 rounded-full text-purple-600">
            <PieChart size={32} />
          </div>
          <span className="font-semibold text-gray-700">Dashboard</span>
        </button>

        <div className="bg-gray-50 p-6 rounded-xl shadow-inner flex flex-col items-center justify-center gap-1 border border-gray-100">
          <span className="text-gray-400 text-xs text-center">Vendas Hoje</span>
          <span className="text-xl font-bold text-gray-600">R$ {salesHistory.reduce((acc, curr) => acc + parseFloat(curr.total), 0).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );

  const POSScreen = () => (
    <div className="flex flex-col h-full relative">
      <div className="p-4 bg-white shadow-sm z-10 sticky top-0">
        <h2 className="text-lg font-bold text-gray-800">Caixa / Venda</h2>
      </div>
      
      {/* Ajustei o padding bottom para garantir que a lista não fique escondida atrás do carrinho */}
      <div className="flex-1 overflow-y-auto p-4 pb-96">
        <div className="grid grid-cols-2 gap-3">
          {products.map(product => (
            <button 
              key={product.id}
              onClick={() => addToCart(product)}
              className={`${product.color} p-4 rounded-xl flex flex-col items-center gap-2 border border-black/5 active:scale-95 transition-transform`}
            >
              <span className="text-4xl">{product.icon}</span>
              <div className="text-center">
                <p className="font-bold text-gray-800 text-sm">{product.name}</p>
                <p className="text-green-700 font-bold text-sm">R$ {product.price.toFixed(2)} / {product.unit}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal de Edição de Item do Carrinho */}
      {editingCartItem && (
        <div className="absolute inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-xs shadow-2xl">
            <h3 className="font-bold text-lg mb-4 text-gray-800">Editar {editingCartItem.name}</h3>
            
            <label className="text-xs text-gray-500 font-bold uppercase mb-1 block">Preço Unitário (R$)</label>
            <input 
              type="text" 
              inputMode="decimal"
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg mb-4 font-bold text-lg"
              value={editItemPrice}
              onChange={(e) => setEditItemPrice(e.target.value)}
            />

            <label className="text-xs text-gray-500 font-bold uppercase mb-1 block">Quantidade</label>
            <input 
              type="text" 
              inputMode="decimal"
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg mb-6 font-bold text-lg"
              value={editItemQty}
              onChange={(e) => setEditItemQty(e.target.value)}
            />

            <div className="flex gap-2">
              <button 
                onClick={() => setEditingCartItem(null)}
                className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold"
              >
                Cancelar
              </button>
              <button 
                onClick={saveCartItemEdit}
                className="flex-1 py-3 bg-green-600 text-white rounded-xl font-bold shadow-md"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}

      {cart.length > 0 && (
        /* CORREÇÃO AQUI: Mudei de bottom-0 para bottom-20. 
           Assim o carrinho fica logo ACIMA da barra de navegação, sem sobrepor. */
        <div className="absolute bottom-20 w-full bg-white shadow-[0_-4px_15px_-3px_rgba(0,0,0,0.15)] rounded-t-3xl p-5 border-t z-20 transition-all flex flex-col gap-4">
          
          <div className="max-h-32 overflow-y-auto border-b border-gray-100 pb-2">
             <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                   <ShoppingBasket size={14} className="text-gray-400"/>
                   <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Itens no Carrinho</span>
                </div>
                <span className="text-[10px] text-blue-500 font-bold bg-blue-50 px-2 py-1 rounded-full">Toque no lápis para editar</span>
             </div>
             {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm py-2 border-b border-dashed border-gray-50 last:border-0 group">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-100 text-green-800 text-xs font-extrabold px-2 py-0.5 rounded-md min-w-[2rem] text-center">
                      {item.qty}x
                    </span>
                    <span className="text-gray-700 font-medium">{item.name}</span>
                    <button 
                      onClick={() => openEditCartItem(item)}
                      className="bg-gray-100 p-1 rounded-full text-gray-500 hover:bg-blue-100 hover:text-blue-600"
                    >
                      <Pencil size={12} />
                    </button>
                  </div>
                  <span className="font-bold text-gray-900">
                    R$ {(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
             ))}
          </div>

          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Forma de Pagamento</span>
            <div className="flex gap-2">
              <button 
                onClick={() => setSelectedPaymentMethod('money')}
                className={`flex-1 flex flex-col items-center justify-center p-2 rounded-lg border-2 transition-all ${selectedPaymentMethod === 'money' ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-100 text-gray-400'}`}
              >
                <Banknote size={20} />
                <span className="text-[10px] font-bold mt-1">Dinheiro</span>
              </button>
              <button 
                onClick={() => setSelectedPaymentMethod('card')}
                className={`flex-1 flex flex-col items-center justify-center p-2 rounded-lg border-2 transition-all ${selectedPaymentMethod === 'card' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-100 text-gray-400'}`}
              >
                <CreditCard size={20} />
                <span className="text-[10px] font-bold mt-1">Cartão</span>
              </button>
              <button 
                onClick={() => setSelectedPaymentMethod('pix')}
                className={`flex-1 flex flex-col items-center justify-center p-2 rounded-lg border-2 transition-all ${selectedPaymentMethod === 'pix' ? 'border-purple-500 bg-purple-50 text-purple-700' : 'border-gray-100 text-gray-400'}`}
              >
                <QrCode size={20} />
                <span className="text-[10px] font-bold mt-1">Pix</span>
              </button>
            </div>
          </div>

          <div className="flex justify-between items-end">
            <span className="text-gray-500 font-medium text-sm">Total a Pagar</span>
            <span className="text-3xl font-extrabold text-green-700">R$ {calculateTotal()}</span>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => setCart([])}
              className="bg-red-50 text-red-500 p-4 rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center"
              title="Limpar Carrinho"
            >
              <Trash2 size={24} />
            </button>
            <button 
              onClick={finalizeSale}
              className="bg-green-600 text-white flex-1 p-4 rounded-xl font-bold text-lg shadow-lg active:bg-green-700 transition-colors flex justify-center items-center gap-2"
            >
              REGISTRAR VENDA <CheckCircle size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const ProductScreen = () => (
    <div className="flex flex-col p-4 pb-24">
      <h2 className="text-lg font-bold text-gray-800 mb-4">Gerenciar Produtos</h2>
      
      <div className={`p-4 rounded-xl shadow-sm border mb-6 transition-colors ${editingProductId ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100'}`}>
        <div className="flex justify-between items-center mb-3">
          <h3 className={`font-semibold ${editingProductId ? 'text-blue-700' : 'text-gray-700'}`}>
            {editingProductId ? 'Editar Produto' : 'Novo Produto'}
          </h3>
          {editingProductId && (
            <button onClick={cancelProductEdit} className="text-gray-400 hover:text-red-500"><X size={20}/></button>
          )}
        </div>
        
        <div className="flex flex-col gap-3">
          <input 
            type="text" 
            placeholder="Nome (ex: Batata)" 
            className="w-full p-3 bg-white rounded-lg border border-gray-200"
            value={newProdName}
            onChange={(e) => setNewProdName(e.target.value)}
          />
          
          <div className="flex gap-2">
            <input 
              type="text"
              inputMode="decimal"
              placeholder="Preço (ex: 5,90)" 
              className="flex-1 p-3 bg-white rounded-lg border border-gray-200"
              value={newProdPrice}
              onChange={(e) => setNewProdPrice(e.target.value)}
            />
            <select 
              className="w-24 p-3 bg-white rounded-lg border border-gray-200 font-medium text-gray-600"
              value={newProdUnit}
              onChange={(e) => setNewProdUnit(e.target.value)}
            >
              <option value="kg">kg</option>
              <option value="un">un</option>
            </select>
          </div>

          <button 
            onClick={handleSaveProduct}
            className={`text-white p-3 rounded-lg font-bold mt-2 flex items-center justify-center gap-2 active:scale-95 transition-transform ${editingProductId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'}`}
          >
            {editingProductId ? <><Save size={20}/> Salvar Alterações</> : <><PlusCircle size={20}/> Adicionar Produto</>}
          </button>
        </div>
      </div>

      <h3 className="font-semibold text-gray-700 mb-2">Lista de Produtos</h3>
      <div className="space-y-2">
        {products.map(item => (
          <div key={item.id} className="bg-white p-3 rounded-lg border border-gray-100 flex justify-between items-center group">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="font-medium text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-500">Unidade: {item.unit}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold text-green-700">R$ {item.price.toFixed(2)}</span>
              <button 
                onClick={() => startEditingProduct(item)}
                className="bg-gray-100 p-2 rounded-lg text-gray-500 hover:bg-blue-100 hover:text-blue-600 active:bg-blue-200"
              >
                <Pencil size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const DashboardScreen = () => {
    const totalSales = salesHistory.reduce((acc, curr) => acc + parseFloat(curr.total), 0);
    const moneySales = salesHistory.filter(s => s.method === 'money').reduce((acc, curr) => acc + parseFloat(curr.total), 0);
    const cardSales = salesHistory.filter(s => s.method === 'card').reduce((acc, curr) => acc + parseFloat(curr.total), 0);
    const pixSales = salesHistory.filter(s => s.method === 'pix').reduce((acc, curr) => acc + parseFloat(curr.total), 0);

    return (
      <div className="flex flex-col h-full p-4 pb-24">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Dashboard de Vendas</h2>
        
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm col-span-2">
            <span className="text-gray-400 text-xs">Faturamento Total</span>
            <div className="text-3xl font-bold text-gray-800">R$ {totalSales.toFixed(2)}</div>
          </div>
          <div className="bg-green-50 p-3 rounded-xl border border-green-100">
            <div className="flex items-center gap-2 mb-1">
              <Banknote size={16} className="text-green-600"/>
              <span className="text-green-800 text-xs font-bold">Dinheiro</span>
            </div>
            <span className="font-bold text-green-700">R$ {moneySales.toFixed(2)}</span>
          </div>
          <div className="bg-purple-50 p-3 rounded-xl border border-purple-100">
            <div className="flex items-center gap-2 mb-1">
              <QrCode size={16} className="text-purple-600"/>
              <span className="text-purple-800 text-xs font-bold">Pix</span>
            </div>
            <span className="font-bold text-purple-700">R$ {pixSales.toFixed(2)}</span>
          </div>
          <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 col-span-2">
            <div className="flex items-center gap-2 mb-1">
              <CreditCard size={16} className="text-blue-600"/>
              <span className="text-blue-800 text-xs font-bold">Cartão (Débito/Crédito)</span>
            </div>
            <span className="font-bold text-blue-700">R$ {cardSales.toFixed(2)}</span>
          </div>
        </div>

        <h3 className="font-semibold text-gray-700 mb-3">Histórico Recente</h3>
        {salesHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-gray-400 bg-white rounded-xl border border-dashed border-gray-200">
            <p className="text-sm">Nenhuma venda registrada hoje.</p>
          </div>
        ) : (
          <div className="space-y-3 overflow-y-auto pb-4">
            {salesHistory.map(sale => (
              <div key={sale.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-500" />
                    <span className="font-bold text-gray-700">Venda #{sale.id.toString().slice(-4)}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{sale.time}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      sale.method === 'money' ? 'bg-green-100 text-green-700' :
                      sale.method === 'card' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                    }`}>
                      {sale.method === 'money' ? 'Dinheiro' : sale.method === 'card' ? 'Cartão' : 'Pix'}
                    </span>
                  </div>
                </div>
                <span className="font-bold text-lg text-green-700">R$ {sale.total}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center font-sans">
      <div className="w-full max-w-sm h-[800px] bg-gray-50 shadow-2xl overflow-hidden relative border-8 border-gray-800 rounded-[3rem]">
        
        <div className="bg-green-700 h-8 w-full flex justify-between items-center px-6 text-[10px] text-white font-bold select-none">
          <span>12:30</span>
          <div className="flex gap-1">
            <span>4G</span>
            <span>100%</span>
          </div>
        </div>

        <div className="bg-white p-4 flex justify-between items-center shadow-sm z-30 relative">
          <div className="flex items-center gap-2">
             <div className="bg-green-100 p-2 rounded-lg text-green-700">
               <Package size={20} />
             </div>
             <span className="font-bold text-green-800 tracking-tight">Estrela do Pioneiro</span>
          </div>
          <Menu size={24} className="text-gray-600" />
        </div>

        <div className="h-[calc(100%-120px)] overflow-y-auto bg-gray-50">
          {currentScreen === 'home' && <HomeScreen />}
          {currentScreen === 'pos' && <POSScreen />}
          {currentScreen === 'products' && <ProductScreen />}
          {currentScreen === 'history' && <DashboardScreen />}
        </div>

        <div className="absolute bottom-0 w-full h-20 bg-white border-t border-gray-100 flex justify-around items-center px-2 pb-2 z-40">
          <button 
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg w-16 ${currentScreen === 'home' ? 'text-green-600' : 'text-gray-400'}`}
          >
            <Home size={24} />
            <span className="text-[10px] font-medium">Início</span>
          </button>
          
          <button 
            onClick={() => setCurrentScreen('pos')}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg w-16 ${currentScreen === 'pos' ? 'text-green-600' : 'text-gray-400'}`}
          >
            <ShoppingBasket size={24} />
            <span className="text-[10px] font-medium">Caixa</span>
          </button>

          <button 
            onClick={() => setCurrentScreen('products')}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg w-16 ${currentScreen === 'products' ? 'text-green-600' : 'text-gray-400'}`}
          >
            <List size={24} />
            <span className="text-[10px] font-medium">Estoque</span>
          </button>
        </div>

        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-300 rounded-full mb-1 z-50"></div>

      </div>
    </div>
  );
}