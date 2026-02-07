import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { 
  Shield, Zap, Globe, BookOpen, Clock, ChevronRight, Activity, 
  Coffee, Info, Terminal, Settings, RefreshCw, Database, Cpu,
  Home, AlertCircle, TrendingUp, Filter, Bell, Save, ExternalLink, ArrowLeft, Share2, Bookmark, Calendar
} from 'lucide-react';

// ============ 布局组件 (包含侧边栏) ============
function Layout({ children }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // 导航菜单项
  const navItems = [
    { id: 'dashboard', label: '今日晨报', icon: <BookOpen className="w-5 h-5" />, path: '/' },
    { id: 'logs', label: '系统日志', icon: <Terminal className="w-5 h-5" />, path: '/logs' },
    { id: 'config', label: '系统配置', icon: <Settings className="w-5 h-5" />, path: '/config' },
  ];
  
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col md:flex-row">
      {/* 侧边栏 */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex-shrink-0 p-4">
        <div className="flex items-center gap-2 mb-8 text-white">
          <Database className="w-6 h-6 text-blue-400" />
          <span className="font-bold text-lg">AI 瞭望台</span>
        </div>
        
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${window.location.pathname === item.path ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'}`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 pt-8 border-t border-slate-700">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">控制中心</p>
          <Link 
            to="/logs"
            className="block w-full text-center px-4 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-500 shadow-lg hover:shadow-emerald-900/20 transition-all"
          >
            <Zap className="w-5 h-5 inline mr-2" />
            启动模拟扫描
          </Link>
          <p className="text-xs text-slate-500 mt-2 text-center">
            演示完整工作流程
          </p>
        </div>
      </aside>

      {/* 主内容区 - children 会在这里渲染 */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-10 px-6 py-4 flex justify-between items-center shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-slate-900">AI 发展动态监控面板</h1>
            <p className="text-xs text-slate-500">System Status: Live • 数据已就绪</p>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              Live
            </span>
          </div>
        </header>
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}

// ============ 仪表板首页 ============
function DashboardPage() {
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();
  
  // 模拟数据
  const dailyReport = {
    date: new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' }),
    safetyScore: 85,
    summary: "昨夜，AI 领域在多模态理解方面有微小突破，但没有发生根本性的底层逻辑改变。全球监管机构正在推进更严格的 AI 水印法案。总体而言，今天是“平稳进化”的一天。",
    news: [
      {
        id: 1,
        category: "impact",
        title: "欧盟通过新的 AI 版权法案",
        content: "这项新规要求所有生成式 AI 必须披露训练数据来源。这对创作者是好消息，意味着 AI 的黑盒正在逐渐变得透明。",
        impactLevel: "高",
        icon: <Shield className="w-5 h-5 text-emerald-500" />,
        color: "bg-emerald-50 border-emerald-200"
      },
      {
        id: 2,
        category: "tech",
        title: "模型能够在 3 秒内生成 3D 建筑模型",
        content: "这主要影响建筑和游戏行业。虽然效率提升了，但目前仍需要人类设计师进行细节修正。它是一个工具，而不是替代者。",
        impactLevel: "中",
        icon: <Zap className="w-5 h-5 text-blue-500" />,
        color: "bg-blue-50 border-blue-200"
      },
      {
        id: 3,
        category: "society",
        title: "具备同理心的医疗陪护 AI 开始试点",
        content: "在老年护理领域，新型 AI 展现出了比以往更强的耐心。这不是 AI 产生了情感，而是它的语言模型在模拟安慰语气上更加逼真了。",
        impactLevel: "中",
        icon: <Activity className="w-5 h-5 text-purple-500" />,
        color: "bg-purple-50 border-purple-200"
      }
    ]
  };
  
  const filteredNews = dailyReport.news.filter(item => 
    filter === 'all' || item.impactLevel === filter
  );
  
  const handleNewsClick = (id) => {
    navigate(`/news/${id}`);
  };
  
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* 顶部统计 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow">
          <div className="flex items-center gap-3">
            <Shield className="text-green-500" />
            <div>
              <span className="font-bold text-3xl">{dailyReport.safetyScore}%</span>
              <p className="text-sm text-gray-500">安全指数</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <div className="flex items-center gap-3">
            <Calendar className="text-blue-500" />
            <div>
              <span className="font-bold text-xl">{dailyReport.date}</span>
              <p className="text-sm text-gray-500">最后更新</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <div className="flex items-center gap-3">
            <TrendingUp className="text-purple-500" />
            <div>
              <span className="font-bold text-3xl">{dailyReport.news.length}</span>
              <p className="text-sm text-gray-500">监控项目</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow flex items-center justify-center">
          <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
            <RefreshCw className="inline mr-2" />
            刷新数据
          </button>
        </div>
      </div>
      
      {/* 核心摘要 */}
      <section className="bg-white rounded-2xl p-6 shadow border border-slate-100">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Info className="w-5 h-5 text-blue-500" />
          昨夜核心简报
        </h2>
        <p className="text-slate-600 leading-relaxed">
          {dailyReport.summary}
        </p>
      </section>
      
      {/* 过滤与新闻列表 */}
      <div>
        <div className="flex gap-2 mb-6">
          {['全部', '高', '中', '低'].map((level) => (
            <button
              key={level}
              onClick={() => setFilter(level === '全部' ? 'all' : level)}
              className={`px-4 py-2 rounded-lg ${filter === (level === '全部' ? 'all' : level) ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}
            >
              {level}
            </button>
          ))}
        </div>
        
        <div className="space-y-4">
          {filteredNews.map((item) => (
            <div 
              key={item.id} 
              className={`group relative bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all border-l-4 ${item.color} cursor-pointer`}
              onClick={() => handleNewsClick(item.id)}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  {item.icon}
                  <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                    item.impactLevel === '高' ? 'bg-red-100 text-red-700' :
                    item.impactLevel === '中' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    影响等级: {item.impactLevel}
                  </span>
                </div>
                <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded">
                  {item.category === 'impact' ? '社会影响' : item.category === 'tech' ? '技术突破' : '生活应用'}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {item.content}
              </p>
              <div className="mt-3 text-sm font-medium text-blue-600 flex items-center gap-1">
                查看详情 <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============ 系统日志页 ============
function LogsPage() {
  const [logs, setLogs] = useState([]);
  const logsEndRef = useRef(null);
  
  const addLog = (message) => {
    setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), text: message }]);
  };
  
  const runAgentPipeline = async () => {
    setLogs([]);
    
    addLog("正在启动每日情报抓取 Agent...");
    await new Promise(r => setTimeout(r, 800));
    addLog("连接 RSS 源: TechCrunch/AI (HTTP 200 OK)");
    await new Promise(r => setTimeout(r, 600));
    addLog("连接 RSS 源: HackerNews (HTTP 200 OK)");
    await new Promise(r => setTimeout(r, 600));
    addLog("API调用: arXiv Search (keywords='LLM', 'Safety')...");
    addLog(">> 发现 128 篇新论文");
    await new Promise(r => setTimeout(r, 1000));
    
    addLog("正在进行初级筛选...");
    addLog(">> 过滤掉 85% 纯技术参数类论文");
    await new Promise(r => setTimeout(r, 1000));
    
    addLog("调用 GPT-4-Turbo 进行摘要生成...");
    addLog(">> Prompt: '分析这三条新闻对普通人类的生存影响'");
    await new Promise(r => setTimeout(r, 1500));
    addLog(">> 生成安全感指数: 82/100");
    
    addLog("数据已结构化。前端渲染完成。");
    await new Promise(r => setTimeout(r, 500));
    addLog("=== 模拟流程完成 ===");
  };
  
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);
  
  useEffect(() => {
    runAgentPipeline();
  }, []);
  
  return (
    <div>
      <div className="mb-6">
        <button 
          onClick={runAgentPipeline}
          className="px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-500 shadow-lg hover:shadow-emerald-900/20 transition-all flex items-center gap-2"
        >
          <RefreshCw className="w-5 h-5" />
          重新运行扫描
        </button>
        <p className="text-sm text-gray-500 mt-2">此页面模拟后端 Agent 抓取、分析和生成报告的全过程。</p>
      </div>
      
      <div className="bg-slate-900 rounded-xl p-6 font-mono text-sm text-green-400 shadow-lg min-h-[500px]">
        <div className="flex items-center gap-2 border-b border-slate-700 pb-4 mb-4 text-slate-400">
          <Terminal className="w-4 h-4" />
          <span>Backend Process Log - AI Watchtower Agent</span>
        </div>
        <div className="space-y-2">
          {logs.length === 0 && <p className="text-slate-600">正在初始化日志...</p>}
          {logs.map((log, index) => (
            <div key={index} className="flex gap-4 animate-in fade-in duration-300">
              <span className="text-slate-500 flex-shrink-0">[{log.time}]</span>
              <span>{log.text}</span>
            </div>
          ))}
          <div ref={logsEndRef} />
        </div>
      </div>
    </div>
  );
}

// ============ 系统配置页 ============
function ConfigPage() {
  const [settings, setSettings] = useState({
    apiKey: '',
    rssFeeds: [
      'https://techcrunch.com/feed/',
      'https://hnrss.org/frontpage',
      'https://arxiv.org/rss/cs.AI'
    ],
    notification: true,
    refreshInterval: 5,
    categories: ['tech', 'impact', 'society']
  });
  
  const saveSettings = () => {
    localStorage.setItem('ai-watchtower-settings', JSON.stringify(settings));
    alert('设置已保存！ (演示功能)');
  };
  
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-8">系统配置</h1>
      
      <div className="space-y-8">
        {/* API配置 */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5" /> API配置
          </h2>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">OpenAI API Key</label>
            <input
              type="password"
              placeholder="sk-..."
              className="w-full p-3 border border-gray-300 rounded-lg"
              value={settings.apiKey}
              onChange={e => setSettings({...settings, apiKey: e.target.value})}
            />
            <p className="text-sm text-gray-500 mt-1">用于深度分析和摘要生成 (演示中无需真实Key)</p>
          </div>
        </div>
        
        {/* 数据源管理 */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-bold mb-4">数据源管理 (RSS Feeds)</h2>
          {settings.rssFeeds.map((feed, idx) => (
            <div key={idx} className="flex gap-2 mb-3">
              <input
                className="flex-1 p-3 border border-gray-300 rounded"
                value={feed}
                onChange={e => {
                  const newFeeds = [...settings.rssFeeds];
                  newFeeds[idx] = e.target.value;
                  setSettings({...settings, rssFeeds: newFeeds});
                }}
              />
              <button 
                onClick={() => {
                  const newFeeds = settings.rssFeeds.filter((_, i) => i !== idx);
                  setSettings({...settings, rssFeeds: newFeeds});
                }}
                className="px-4 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
              >
                删除
              </button>
            </div>
          ))}
          <button 
            onClick={() => setSettings({
              ...settings, 
              rssFeeds: [...settings.rssFeeds, 'https://example.com/new-feed.rss']
            })}
            className="mt-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
          >
            + 添加新数据源
          </button>
        </div>
        
        {/* 保存按钮 */}
        <div className="bg-white p-6 rounded-xl shadow">
          <button
            onClick={saveSettings}
            className="w-full py-4 bg-blue-500 text-white rounded-xl flex items-center justify-center gap-3 hover:bg-blue-600 transition text-lg font-medium"
          >
            <Save className="w-6 h-6" /> 保存所有配置
          </button>
          <p className="text-sm text-gray-500 text-center mt-3">
            此配置将保存在您的浏览器本地存储中。
          </p>
        </div>
      </div>
    </div>
  );
}

// ============ 新闻详情页 ============
function NewsDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // 模拟数据
  const newsItem = {
    id: 1,
    category: "impact",
    title: "欧盟通过新的 AI 版权法案",
    content: "这项新规要求所有生成式 AI 必须披露训练数据来源。这对创作者是好消息，意味着 AI 的黑盒正在逐渐变得透明。法案还要求AI生成的内容必须带有不可移除的水印，以便于追踪和识别。这一立法被视为在AI创新与创作者权利保护之间寻找平衡的重要一步。",
    detailedAnalysis: "该法案的影响可能超出欧洲范围，形成所谓的‘布鲁塞尔效应’。全球主要的科技公司为了进入欧盟市场，可能会将这一标准应用到全球产品中。从长期看，这推动了AI产业的透明化和规范化，但短期内可能增加开发成本。",
    impactLevel: "高",
    publishedAt: new Date().toISOString(),
    sources: [
      { name: "欧盟官方公报", url: "#" },
      { name: "TechCrunch 深度分析", url: "#" }
    ]
  };
  
  return (
    <div className="max-w-4xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="inline-flex items-center text-blue-500 hover:text-blue-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        返回上一页
      </button>
      
      <article className="bg-white rounded-2xl p-8 shadow-lg">
        <div className="flex justify-between items-start mb-6">
          <div>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
              深度分析报告
            </span>
            <h1 className="text-3xl font-bold mt-4">{newsItem.title}</h1>
            <div className="flex items-center gap-4 mt-2 text-gray-500">
              <span>发布时间: {new Date(newsItem.publishedAt).toLocaleDateString('zh-CN')}</span>
              <span>影响等级: <strong className="text-red-600">{newsItem.impactLevel}</strong></span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-3 hover:bg-gray-100 rounded-full">
              <Bookmark className="w-5 h-5" />
            </button>
            <button className="p-3 hover:bg-gray-100 rounded-full">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="prose max-w-none">
          <div className="text-lg text-gray-700 leading-relaxed mb-8">
            {newsItem.content}
          </div>
          
          <div className="p-6 bg-blue-50 rounded-xl mb-8">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <AlertCircle className="w-6 h-6" /> 影响分析
            </h3>
            <p>{newsItem.detailedAnalysis}</p>
          </div>
          
          <div>
            <h4 className="font-bold mb-3 text-lg">📚 参考资料与数据源</h4>
            <ul className="space-y-2">
              {newsItem.sources.map((source, idx) => (
                <li key={idx}>
                  <a href={source.url} className="text-blue-500 hover:underline flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    {source.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}

// ============ 主应用入口 ============
function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/logs" element={<LogsPage />} />
          <Route path="/config" element={<ConfigPage />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;