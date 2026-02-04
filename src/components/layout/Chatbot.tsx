import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    MessageCircle, X, Send, Bot, User,
    Lightbulb, MapPin, Recycle, Gift, HelpCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
    id: string;
    type: 'user' | 'bot';
    content: string;
    timestamp: Date;
    suggestions?: string[];
}

const quickQuestions = [
    { icon: MapPin, text: "Where's the nearest bin?", query: "find nearest bin" },
    { icon: Recycle, text: "What can I recycle?", query: "what items can recycle" },
    { icon: Gift, text: "How do rewards work?", query: "explain rewards system" },
    { icon: HelpCircle, text: "How to scan items?", query: "how to scan items" },
];

const botResponses: Record<string, { response: string; suggestions?: string[] }> = {
    "find nearest bin": {
        response: "I can help you find the nearest e-waste bin! Based on your location, the closest bin is **Central Mall E-Waste Point** at 123 Main Street, Downtown - just 0.3 miles away. It accepts phones, batteries, chargers, cables, and headphones. Would you like directions?",
        suggestions: ["Get directions", "Check bin capacity", "What else can I recycle there?"]
    },
    "what items can recycle": {
        response: "You can recycle many e-waste items with us! 📱 **Mobile phones**, 💻 **laptops**, 🔋 **batteries**, 🔌 **chargers**, 🔗 **cables**, 📲 **tablets**, 🎧 **headphones**, and ⌚ **smartwatches**. Each item has different point values - phones are worth ~15 points, laptops ~45 points!",
        suggestions: ["Check item values", "Find compatible bins", "Learn about scanning"]
    },
    "explain rewards system": {
        response: "Our rewards system is simple! 🎉 Earn points for every item you recycle, level up to unlock better rewards, and redeem points for discounts, eco-products, or even plant trees! You currently have points that can be redeemed for various rewards. Check your rewards page for details!",
        suggestions: ["View my rewards", "See available rewards", "Check my points"]
    },
    "how to scan items": {
        response: "For best AI detection results: 📸 **Place your item on a clean, white background** with good lighting. **Remove cases/covers** and capture the **entire device** from directly above. Our AI analyzes shape, size, and color patterns to identify the item accurately. If confidence is low, you can manually correct the detection!",
        suggestions: ["Try scanning now", "What items can I scan?", "Scanning troubleshooting"]
    },
    "get directions": {
        response: "I'll open directions to Central Mall E-Waste Point for you! 🗺️ The bin is located at 123 Main Street, Downtown. It's currently 45% full and operational. You can also check real-time capacity on the Find Bin page.",
        suggestions: ["Check other bins", "Bin operating hours", "What to bring"]
    },
    "scanning troubleshooting": {
        response: "Having scanning issues? 🔧 Try these fixes: **Better lighting** (avoid shadows), **cleaner background** (white paper works best), **remove all cases/covers**, and **take photo from directly above**. If AI confidence is still low, you can manually select the correct item type from the buttons shown!",
        suggestions: ["Try scanning again", "What items can I scan?", "Contact support"]
    },
    "what items can i scan": {
        response: "You can scan these e-waste items: 📱 **Phones** (smartphones, old mobiles), 💻 **Laptops**, 📲 **Tablets**, 🔋 **Batteries**, 🔌 **Chargers**, 🔗 **Cables**, 🎧 **Headphones**, ⌚ **Smartwatches**. Each item has different point values based on type and condition!",
        suggestions: ["Check point values", "Try scanning now", "Find nearest bin"]
    },
    "default": {
        response: "I'm here to help with your e-waste recycling questions! 🌱 I can assist with finding bins, explaining our rewards system, helping with scanning, or answering general recycling questions. What would you like to know?",
        suggestions: ["Find nearest bin", "Explain rewards", "Scanning help", "Recycling tips"]
    }
};

export function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            type: 'bot',
            content: "Hi! I'm EcoBot, your recycling assistant! 🌱 How can I help you today?",
            timestamp: new Date(),
            suggestions: ["Find nearest bin", "What can I recycle?", "How do rewards work?"]
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSendMessage = (content: string) => {
        if (!content.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            type: 'user',
            content: content.trim(),
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        // Simulate bot response delay
        setTimeout(() => {
            const botResponse = getBotResponse(content.toLowerCase());
            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                type: 'bot',
                content: botResponse.response,
                timestamp: new Date(),
                suggestions: botResponse.suggestions,
            };

            setMessages(prev => [...prev, botMessage]);
            setIsTyping(false);
        }, 1000 + Math.random() * 1000);
    };

    const getBotResponse = (query: string): { response: string; suggestions?: string[] } => {
        // Simple keyword matching
        for (const [key, response] of Object.entries(botResponses)) {
            if (key !== 'default' && (query.includes(key) || key.split(' ').some(word => query.includes(word)))) {
                return response;
            }
        }

        // Check for specific keywords
        if (query.includes('bin') || query.includes('location') || query.includes('near')) {
            return botResponses["find nearest bin"];
        }
        if (query.includes('recycle') || query.includes('item') || query.includes('what')) {
            return botResponses["what items can recycle"];
        }
        if (query.includes('reward') || query.includes('point') || query.includes('earn')) {
            return botResponses["explain rewards system"];
        }
        if (query.includes('scan') || query.includes('photo') || query.includes('camera')) {
            if (query.includes('troubleshoot') || query.includes('problem') || query.includes('issue') || query.includes('wrong') || query.includes('fix')) {
                return botResponses["scanning troubleshooting"];
            }
            if (query.includes('what') || query.includes('which') || query.includes('items')) {
                return botResponses["what items can i scan"];
            }
            return botResponses["how to scan items"];
        }
        if (query.includes('troubleshoot') || query.includes('problem') || query.includes('wrong') || query.includes('incorrect')) {
            return botResponses["scanning troubleshooting"];
        }

        return botResponses["default"];
    };

    const handleQuickQuestion = (query: string) => {
        handleSendMessage(query);
    };

    const handleSuggestionClick = (suggestion: string) => {
        handleSendMessage(suggestion);
    };

    return (
        <>
            {/* Chat Toggle Button */}
            <motion.div
                className="fixed bottom-6 right-6 z-50"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
                <Button
                    onClick={() => setIsOpen(!isOpen)}
                    size="lg"
                    className="h-14 w-14 rounded-full eco-gradient shadow-lg hover:shadow-xl transition-shadow"
                >
                    <AnimatePresence mode="wait">
                        {isOpen ? (
                            <motion.div
                                key="close"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <X className="h-6 w-6 text-primary-foreground" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="chat"
                                initial={{ rotate: 90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: -90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <MessageCircle className="h-6 w-6 text-primary-foreground" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </Button>
            </motion.div>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.8 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="fixed bottom-24 right-6 w-96 h-[500px] bg-background border border-border rounded-2xl shadow-2xl z-40 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex items-center gap-3 p-4 border-b border-border eco-gradient">
                            <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                                <Bot className="h-5 w-5 text-primary-foreground" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-primary-foreground">EcoBot</h3>
                                <p className="text-xs text-primary-foreground/80">Your recycling assistant</p>
                            </div>
                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        </div>

                        {/* Messages */}
                        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                            <div className="space-y-4">
                                {messages.map((message) => (
                                    <motion.div
                                        key={message.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={cn(
                                            "flex gap-3",
                                            message.type === 'user' ? "justify-end" : "justify-start"
                                        )}
                                    >
                                        {message.type === 'bot' && (
                                            <div className="w-8 h-8 rounded-full eco-gradient flex items-center justify-center flex-shrink-0">
                                                <Bot className="h-4 w-4 text-primary-foreground" />
                                            </div>
                                        )}
                                        <div
                                            className={cn(
                                                "max-w-[80%] rounded-2xl px-4 py-2 text-sm",
                                                message.type === 'user'
                                                    ? "bg-primary text-primary-foreground ml-auto"
                                                    : "bg-muted text-foreground"
                                            )}
                                        >
                                            <div className="whitespace-pre-wrap">{message.content}</div>
                                            {message.suggestions && (
                                                <div className="flex flex-wrap gap-1 mt-2">
                                                    {message.suggestions.map((suggestion, index) => (
                                                        <Button
                                                            key={index}
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-6 px-2 text-xs bg-background/50 hover:bg-background/80"
                                                            onClick={() => handleSuggestionClick(suggestion)}
                                                        >
                                                            {suggestion}
                                                        </Button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        {message.type === 'user' && (
                                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                                                <User className="h-4 w-4 text-primary-foreground" />
                                            </div>
                                        )}
                                    </motion.div>
                                ))}

                                {/* Typing Indicator */}
                                {isTyping && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex gap-3"
                                    >
                                        <div className="w-8 h-8 rounded-full eco-gradient flex items-center justify-center">
                                            <Bot className="h-4 w-4 text-primary-foreground" />
                                        </div>
                                        <div className="bg-muted rounded-2xl px-4 py-2">
                                            <div className="flex gap-1">
                                                <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" />
                                                <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0.1s' }} />
                                                <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0.2s' }} />
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        </ScrollArea>

                        {/* Quick Questions */}
                        {messages.length === 1 && (
                            <div className="p-4 border-t border-border">
                                <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
                                <div className="grid grid-cols-2 gap-2">
                                    {quickQuestions.map((question, index) => (
                                        <Button
                                            key={index}
                                            variant="outline"
                                            size="sm"
                                            className="h-auto p-2 text-xs justify-start"
                                            onClick={() => handleQuickQuestion(question.query)}
                                        >
                                            <question.icon className="h-3 w-3 mr-1 flex-shrink-0" />
                                            <span className="truncate">{question.text}</span>
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Input */}
                        <div className="p-4 border-t border-border">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    handleSendMessage(inputValue);
                                }}
                                className="flex gap-2"
                            >
                                <Input
                                    ref={inputRef}
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="Ask me anything about recycling..."
                                    className="flex-1"
                                    disabled={isTyping}
                                />
                                <Button
                                    type="submit"
                                    size="icon"
                                    disabled={!inputValue.trim() || isTyping}
                                    className="eco-gradient"
                                >
                                    <Send className="h-4 w-4" />
                                </Button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}