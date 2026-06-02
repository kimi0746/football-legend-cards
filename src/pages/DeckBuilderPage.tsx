import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Check } from 'lucide-react';
import { useDeckStore } from '../stores/deckStore';
import { useCardStore } from '../stores/cardStore';
import { Card } from '../components/cards/Card';
import { CardDetail } from '../components/cards/CardDetail';
import { Button } from '../components/ui/Button';
import { Card as CardType } from '../data/types';

export const DeckBuilderPage: React.FC = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newDeckName, setNewDeckName] = useState('');
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null);
  const { decks, activeDeckId, createDeck, deleteDeck, addCardToDeck, removeCardFromDeck, setActiveDeck, renameDeck } = useDeckStore();
  const { collectedCards } = useCardStore();

  const activeDeck = decks.find(d => d.id === activeDeckId);
  const availableCards = collectedCards.filter(card => {
    if (!activeDeck) return true;
    const countInDeck = activeDeck.cards.filter(c => c.id === card.id).length;
    return countInDeck < 2;
  });

  const handleCreateDeck = () => {
    if (newDeckName.trim()) {
      createDeck(newDeckName.trim());
      setNewDeckName('');
      setShowCreateModal(false);
    }
  };

  const handleAddCard = (card: CardType) => {
    if (activeDeckId) {
      addCardToDeck(activeDeckId, card);
    }
  };

  const handleRemoveCard = (cardId: string) => {
    if (activeDeckId) {
      removeCardFromDeck(activeDeckId, cardId);
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-orbitron font-bold text-2xl text-white">
            卡组构建
          </h1>
          <Button onClick={() => setShowCreateModal(true)} className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            新建卡组
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="glass-effect p-4 rounded-xl mb-4">
              <h2 className="font-orbitron font-semibold text-sm text-gray-400 mb-3">
                我的卡组 ({decks.length})
              </h2>
              <div className="space-y-2">
                {decks.map(deck => (
                  <div
                    key={deck.id}
                    onClick={() => setActiveDeck(deck.id)}
                    className={`
                      p-3 rounded-lg cursor-pointer transition-all
                      ${activeDeckId === deck.id 
                        ? 'bg-gold/20 border border-gold' 
                        : 'bg-white/5 hover:bg-white/10'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-rajdhani font-semibold text-white">
                        {deck.name}
                      </span>
                      <span className="text-xs text-gray-400">
                        {deck.cards.length}/5
                      </span>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          const newName = prompt('输入新的卡组名称:', deck.name);
                          if (newName) renameDeck(deck.id, newName);
                        }}
                        className="p-1 rounded hover:bg-white/10"
                      >
                        <Edit2 className="w-4 h-4 text-gray-400" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm('确定删除这个卡组?')) {
                            deleteDeck(deck.id);
                          }
                        }}
                        className="p-1 rounded hover:bg-red-500/20"
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  </div>
                ))}
                {decks.length === 0 && (
                  <div className="text-center text-gray-500 py-4">
                    还没有卡组，创建一个吧！
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            {activeDeck ? (
              <div className="space-y-6">
                <div className="glass-effect p-4 rounded-xl">
                  <h2 className="font-orbitron font-semibold text-sm text-gray-400 mb-3">
                    当前卡组: {activeDeck.name}
                  </h2>
                  <div className="grid grid-cols-5 gap-2">
                    {Array.from({ length: 5 }).map((_, index) => {
                      const card = activeDeck.cards[index];
                      return (
                        <div key={index} className="aspect-[3/4]">
                          {card ? (
                            <div className="relative group">
                              <Card card={card} size="sm" />
                              <button
                                onClick={() => handleRemoveCard(card.id)}
                                className="absolute top-1 right-1 p-1 rounded-full bg-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <Trash2 className="w-3 h-3 text-white" />
                              </button>
                            </div>
                          ) : (
                            <div className="w-full h-full border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center">
                              <Plus className="w-6 h-6 text-gray-600" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="glass-effect p-4 rounded-xl">
                  <h2 className="font-orbitron font-semibold text-sm text-gray-400 mb-3">
                    可添加的卡牌
                  </h2>
                  <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                    {availableCards.map(card => (
                      <div
                        key={card.id}
                        className="cursor-pointer hover:scale-105 transition-transform"
                        onClick={() => handleAddCard(card)}
                      >
                        <Card card={card} size="sm" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="glass-effect p-12 rounded-xl text-center">
                <div className="text-6xl mb-4">📋</div>
                <h3 className="font-orbitron font-bold text-xl text-white mb-2">
                  选择或创建卡组
                </h3>
                <p className="text-gray-400 mb-4">
                  从左侧选择一个卡组或创建一个新的卡组
                </p>
                <Button onClick={() => setShowCreateModal(true)}>
                  创建卡组
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowCreateModal(false)}
          />
          <div className="relative glass-effect p-6 rounded-xl w-full max-w-md animate-bounce-in">
            <h2 className="font-orbitron font-bold text-xl text-white mb-4">
              创建新卡组
            </h2>
            <input
              type="text"
              value={newDeckName}
              onChange={(e) => setNewDeckName(e.target.value)}
              placeholder="输入卡组名称..."
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-gold mb-4"
              onKeyDown={(e) => e.key === 'Enter' && handleCreateDeck()}
            />
            <div className="flex gap-3">
              <Button onClick={handleCreateDeck} className="flex-1 flex items-center justify-center gap-2">
                <Check className="w-4 h-4" />
                创建
              </Button>
              <Button variant="outline" onClick={() => setShowCreateModal(false)} className="flex-1">
                取消
              </Button>
            </div>
          </div>
        </div>
      )}

      {selectedCard && (
        <CardDetail
          card={selectedCard}
          onClose={() => setSelectedCard(null)}
        />
      )}
    </div>
  );
};

export default DeckBuilderPage;
