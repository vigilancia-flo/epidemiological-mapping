import React, { useState, useEffect, useMemo, useRef } from "react";
import SidebarPrivate from "@/components/private/SidebarPrivate";
import { Helmet } from "react-helmet-async";
import {
  Menu,
  Edit,
  Trash2,
  Plus,
  Search,
  RefreshCw,
  Save,
  X,
  Database,
  AlertCircle,
  CheckCircle2,
  Upload,
  FileUp,
  ChevronDown,
  Check,
  BookOpen,
  ChevronUp,
  Info,
  Download,
  FileSpreadsheet,
  FileText,
  FileDown,
  Server,
  Activity,
  Layers,
} from "lucide-react";

const TABELAS = [
  { id: "dengue", nome: "Dengue", endpoint: "/api/dengue/" },
  { id: "tuberculose", nome: "Tuberculose", endpoint: "/api/tuberculose/" },
  { id: "sifilis", nome: "Sífilis", endpoint: "/api/sifilis/" },
  { id: "chagas", nome: "Chagas", endpoint: "/api/chagas/" },
  {
    id: "violenciadomestica",
    nome: "Violência Doméstica",
    endpoint: "/api/violenciadomestica/",
  },
  { id: "hans", nome: "Hanseníase", endpoint: "/api/hans/" },
  { id: "hepatite", nome: "Hepatite", endpoint: "/api/hepatite/" },
  {
    id: "animaispec",
    nome: "Animais Peçonhentos",
    endpoint: "/api/animaispec/",
  },
  { id: "intoxicacao", nome: "Intoxicação", endpoint: "/api/intoxicacao/" },
  { id: "leish", nome: "Leishmaniose", endpoint: "/api/leish/" },
  { id: "aidsadulta", nome: "AIDS Adulta", endpoint: "/api/aidsadulta/" },
  {
    id: "coberturavacinal",
    nome: "Cobertura Vacinal",
    endpoint: "/api/coberturavacinal/",
  },
];

const BACKEND_KEYS = {
  dengue: "dengue",
  tuberculose: "tuberculose",
  sifilis: "sifilis",
  chagas: "chagas",
  violenciadomestica: "violencia",
  hans: "hanseniase",
  hepatite: "hepatite",
  animaispec: "animais_peconhentos",
  intoxicacao: "intoxicacao",
  leish: "leishmaniose",
  aidsadulta: "aids",
};

const FORMATOS_EXPORT = [
  {
    id: "xlsx",
    label: "Excel (.xlsx)",
    desc: "Recomendado para planilhas",
    icon: FileSpreadsheet,
    accent: "text-emerald-600",
    bg: "bg-emerald-100",
  },
  {
    id: "csv",
    label: "CSV (.csv)",
    desc: "Texto separado por ponto e vírgula",
    icon: FileText,
    accent: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    id: "dbf",
    label: "DBF (.dbf)",
    desc: "Compatível com SINAN/legado",
    icon: FileDown,
    accent: "text-amber-600",
    bg: "bg-amber-100",
  },
];

const TABLE_SCHEMAS = {
  dengue: [
    "id_unidade",
    "hospital",
    "nu_notific",
    "data_notificacao",
    "id_agravo",
    "nome_paciente",
    "data_nascimento",
    "cs_sexo",
    "endereco",
    "data_pri_sintoma",
    "classi_fin",
  ],
  tuberculose: ["id_unidade", "nm_ubs", "nu_notific", "ano_notific"],
  sifilis: [
    "id_unidade",
    "nm_ubs",
    "un_saude",
    "nu_notific",
    "ano_notific",
    "data_notificacao",
    "data_notificacao_precisao",
    "id_agravo",
    "nome_paciente",
    "mu_residen",
  ],
  chagas: ["id_unidade", "nm_ubs", "nu_notific", "ano_notific"],
  violenciadomestica: ["id_unidade", "nm_ubs", "nu_notific", "ano_notific"],
  hans: ["id_unidade", "nm_ubs", "nu_notific", "ano_notific"],
  hepatite: ["id_unidade", "nm_ubs", "nu_notific", "ano_notific"],
  animaispec: ["id_unidade", "nm_ubs", "hospital", "nu_notific", "ano_notific"],
  intoxicacao: [
    "id_unidade",
    "nm_ubs",
    "hospital",
    "nu_notific",
    "ano_notific",
  ],
  leish: ["id_unidade", "nm_ubs", "hospital", "nu_notific", "ano_notific"],
  aidsadulta: ["id_unidade", "nm_ubs", "hospital", "nu_notific", "ano_notific"],
  coberturavacinal: [
    "ano",
    "imunobiologico",
    "cobertura_percentual",
    "meta_otima",
    "data_atualizacao",
  ],
};

const REGRAS_NOMENCLATURA = [
  { prefixo: "deng", tabela: "Dengue", exemplo: "DENGBR26.dbf" },
  { prefixo: "tubercu", tabela: "Tuberculose", exemplo: "TUBERCU26.dbf" },
  { prefixo: "sifi", tabela: "Sífilis", exemplo: "SIFIBR26.dbf" },
  {
    prefixo: "violencia",
    tabela: "Violência Doméstica",
    exemplo: "VIOLENCIA26.dbf",
  },
  { prefixo: "chagas", tabela: "Chagas", exemplo: "CHAGASBR26.dbf" },
  { prefixo: "hans", tabela: "Hanseníase", exemplo: "HANSNET26.dbf" },
  { prefixo: "hepatite", tabela: "Hepatite", exemplo: "HEPATITE26.dbf" },
  {
    prefixo: "animaispec",
    tabela: "Animais Peçonhentos",
    exemplo: "ANIMAISPEC26.dbf",
  },
  {
    prefixo: "intoxicacao",
    tabela: "Intoxicação",
    exemplo: "INTOXICACAO26.dbf",
  },
  { prefixo: "leish", tabela: "Leishmaniose", exemplo: "LEISHBR26.dbf" },
  { prefixo: "aidsadulto", tabela: "AIDS Adulto", exemplo: "AIDSADULTO26.dbf" },
  {
    prefixo: "coberturavacinal",
    tabela: "Cobertura Vacinal",
    exemplo: "cobertura_2026.csv",
  },
];

const getToken = () =>
  localStorage.getItem("access_token") ||
  localStorage.getItem("token") ||
  sessionStorage.getItem("access_token") ||
  null;

const getAuthHeaders = (extraHeaders = {}) => {
  const token = getToken();
  return {
    ...extraHeaders,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const handleAuthError = (status) => {
  if (status === 401) {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/login";
    return true;
  }
  return false;
};

const isAdminUser = () => {
  try {
    const token =
      localStorage.getItem("access_token") ||
      localStorage.getItem("token") ||
      sessionStorage.getItem("access_token");
    if (!token) return false;
    const payload = JSON.parse(atob(token.split(".")[1]));
    return (
      payload.role === "ADMIN" ||
      payload.role === "admin" ||
      payload.is_superuser === true
    );
  } catch {
    return false;
  }
};

export default function SystemInformation() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [tabelaAtiva, setTabelaAtiva] = useState(TABELAS[0]);
  const [dados, setDados] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const [editingId, setEditingId] = useState(null);

  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const [isTableDropdownOpen, setIsTableDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const [isExportDropdownOpen, setIsExportDropdownOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(null);
  const exportDropdownRef = useRef(null);

  const [mensagem, setMensagem] = useState({ texto: "", tipo: "" });
  const [isDocOpen, setIsDocOpen] = useState(false);

  // Estados do Relatório
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [isAgravoDropdownOpen, setIsAgravoDropdownOpen] = useState(false);
  const agravoDropdownRef = useRef(null);

  const [reportData, setReportData] = useState({
    mes: "todos",
    ano: new Date().getFullYear(),
    agravo: "geral",
  });

  const baseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "") || "";
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsAdmin(isAdminUser());
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target))
        setIsTableDropdownOpen(false);
      if (
        exportDropdownRef.current &&
        !exportDropdownRef.current.contains(event.target)
      )
        setIsExportDropdownOpen(false);
      if (
        agravoDropdownRef.current &&
        !agravoDropdownRef.current.contains(event.target)
      )
        setIsAgravoDropdownOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  const mostrarMensagem = (texto, tipo) => {
    setMensagem({ texto, tipo });
    setTimeout(() => setMensagem({ texto: "", tipo: "" }), 5000);
  };

  const fetchDados = async () => {
    setLoading(true);
    setMensagem({ texto: "", tipo: "" });
    try {
      const response = await fetch(`${baseUrl}${tabelaAtiva.endpoint}`, {
        method: "GET",
        headers: getAuthHeaders(),
      });
      if (handleAuthError(response.status)) return;
      if (!response.ok)
        throw new Error(`Erro ${response.status} ao buscar dados`);
      const data = await response.json();
      setDados(data);
    } catch (error) {
      mostrarMensagem("Erro ao carregar os dados.", "erro");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDados();
  }, [tabelaAtiva]);

  const handleSyncGoverno = async () => {
    setIsSyncing(true);
    setMensagem({
      texto: "Sincronizando com o Ministério da Saúde...",
      tipo: "sucesso",
    });
    try {
      const response = await fetch(`${baseUrl}/api/sincronizar-governo/`, {
        method: "POST",
        headers: getAuthHeaders(),
      });
      const data = await response.json();
      if (handleAuthError(response.status)) return;
      if (!response.ok) throw new Error(data.erro || "Falha na sincronização.");
      mostrarMensagem(data.mensagem, "sucesso");
      fetchDados();
    } catch (error) {
      mostrarMensagem(error.message || "Erro ao sincronizar.", "erro");
    } finally {
      setIsSyncing(false);
    }
  };

  const dadosFiltrados = useMemo(() => {
    if (!searchTerm) return dados;
    const lowerSearch = searchTerm.toLowerCase();
    return dados.filter((item) =>
      Object.values(item).some((val) =>
        String(val).toLowerCase().includes(lowerSearch),
      ),
    );
  }, [dados, searchTerm]);

  const colunas = TABLE_SCHEMAS[tabelaAtiva.id] || [];

  const handleOpenModal = (item = null) => {
    if (item) {
      setFormData(item);
      setEditingId(item.id);
    } else {
      const initialData = {};
      colunas.forEach((col) => (initialData[col] = ""));
      setFormData(initialData);
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormData({});
    setEditingId(null);
  };
  const handleInputChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    const url = editingId
      ? `${baseUrl}${tabelaAtiva.endpoint}${editingId}/`
      : `${baseUrl}${tabelaAtiva.endpoint}`;
    try {
      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: getAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(formData),
      });
      if (handleAuthError(response.status)) return;
      if (!response.ok) throw new Error("Falha ao salvar o registro.");
      mostrarMensagem(
        `Registro ${editingId ? "atualizado" : "criado"} com sucesso!`,
        "sucesso",
      );
      handleCloseModal();
      fetchDados();
    } catch (error) {
      mostrarMensagem("Erro ao salvar o registro.", "erro");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir?")) return;
    setLoading(true);
    try {
      const response = await fetch(`${baseUrl}${tabelaAtiva.endpoint}${id}/`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      if (handleAuthError(response.status)) return;
      if (!response.ok) throw new Error("Falha ao excluir.");
      mostrarMensagem("Registro excluído com sucesso!", "sucesso");
      fetchDados();
    } catch (error) {
      mostrarMensagem(error.message || "Erro ao excluir.", "erro");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!uploadFile) return;
    setIsUploading(true);
    const formDataUpload = new FormData();
    formDataUpload.append("arquivo", uploadFile);
    formDataUpload.append("tabela_destino", tabelaAtiva.id);
    try {
      const response = await fetch(`${baseUrl}/api/upload/`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: formDataUpload,
      });
      if (handleAuthError(response.status)) return;
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.erro || "Falha ao importar.");
      mostrarMensagem(
        data?.mensagem || "Arquivo importado com sucesso!",
        "sucesso",
      );
      setIsImportModalOpen(false);
      setUploadFile(null);
      fetchDados();
    } catch (error) {
      mostrarMensagem(error.message || "Erro ao importar.", "erro");
    } finally {
      setIsUploading(false);
    }
  };

  const handleExport = async (formato) => {
    const backendKey = BACKEND_KEYS[tabelaAtiva.id];
    if (!backendKey) return;
    setIsExporting(formato);
    try {
      const url = `${baseUrl}/api/exportar/${backendKey}/?formato=${formato}`;
      const response = await fetch(url, {
        method: "GET",
        headers: getAuthHeaders(),
      });
      if (handleAuthError(response.status)) return;
      if (!response.ok) throw new Error(`Erro ao exportar`);
      const blob = await response.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = `${backendKey}_${new Date().toISOString().slice(0, 10)}.${formato}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(downloadUrl);
      mostrarMensagem(`Exportado com sucesso!`, "sucesso");
    } catch (error) {
      mostrarMensagem(error.message, "erro");
    } finally {
      setIsExporting(null);
      setIsExportDropdownOpen(false);
    }
  };

  const handleDownloadReport = async (e) => {
    e.preventDefault();
    setIsGeneratingReport(true);
    setMensagem({ texto: "Gerando PDF, aguarde...", tipo: "sucesso" });

    try {
      const { mes, ano, agravo } = reportData;
      const mesParam = mes !== "todos" ? `&mes=${mes}` : "";
      const url = `${baseUrl}/api/relatorios/mensal/?ano=${ano}&agravo=${agravo}${mesParam}`;

      const response = await fetch(url, {
        method: "GET",
        headers: getAuthHeaders(),
      });
      if (handleAuthError(response.status)) return;
      if (!response.ok) {
        const errBody = await response.json().catch(() => ({}));
        throw new Error(errBody.erro || "Falha ao gerar o relatório.");
      }

      const blob = await response.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;

      const sufixoMes =
        mes !== "todos" ? `_${String(mes).padStart(2, "0")}` : "_anual";
      a.download = `relatorio_${agravo}${sufixoMes}_${ano}.pdf`;

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(downloadUrl);

      mostrarMensagem("Relatório gerado com sucesso!", "sucesso");
      setIsReportModalOpen(false);
    } catch (error) {
      mostrarMensagem(error.message || "Erro ao gerar relatório.", "erro");
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const somenteAdmin = tabelaAtiva.id === "coberturavacinal";
  const podeEditar = !somenteAdmin || isAdmin;
  const podeExportar = Boolean(BACKEND_KEYS[tabelaAtiva.id]);

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden text-slate-800">
      <Helmet>
        <title>Informações do Sistema</title>
      </Helmet>
      <SidebarPrivate
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col h-full w-full overflow-y-auto overflow-x-hidden ml-0 md:ml-[var(--sidebar-width,16rem)] transition-all duration-300">
        <header className="px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-40 bg-gradient-to-r from-[#0f2b46] via-[#1a4a6e] to-[#4180ab] backdrop-blur-xl shadow-lg border-b border-white/10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 text-white bg-white/10 rounded-xl hover:bg-white/20 active:scale-95 transition-all"
            >
              <Menu className="size-6" />
            </button>
            <div className="flex items-center gap-3 text-white">
              <div className="p-2 bg-white/10 rounded-xl shadow-inner">
                <Database className="size-5 md:size-6 text-blue-100" />
              </div>
              <div>
                <h2 className="text-lg md:text-xl font-extrabold tracking-tight">
                  Administração do Sistema
                </h2>
                <p className="text-xs text-blue-200/80 font-medium">
                  Gerenciamento de dados SINAN
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-3 sm:p-4 md:p-8 w-full max-w-[1600px] mx-auto space-y-6 animate-in fade-in duration-500 relative">
          {/* DASHBOARD STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 relative z-0">
            <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center gap-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors" />
              <div className="p-3.5 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl text-blue-600 shadow-sm">
                <Layers className="size-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Tabela Ativa
                </p>
                <p className="text-xl font-black text-slate-800 truncate max-w-[150px] sm:max-w-[200px]">
                  {tabelaAtiva.nome}
                </p>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center gap-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors" />
              <div className="p-3.5 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl text-emerald-600 shadow-sm">
                <Activity className="size-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Registros Totais
                </p>
                <p className="text-xl font-black text-slate-800">
                  {dados.length.toLocaleString("pt-BR")}
                </p>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center gap-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-colors" />
              <div className="p-3.5 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl text-indigo-600 shadow-sm">
                <Server className="size-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Status do Servidor
                </p>
                <div className="flex items-center gap-2">
                  <span className="relative flex size-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full size-2.5 bg-emerald-500"></span>
                  </span>
                  <p className="text-sm font-bold text-slate-800">
                    Online & Sincronizado
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CONTROLES DE TABELA (Aumentado o z-index aqui) */}
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between bg-white/50 p-3 rounded-2xl border border-white backdrop-blur-sm relative z-50">
            <div className="relative w-full sm:w-80" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsTableDropdownOpen(!isTableDropdownOpen)}
                className={`flex items-center justify-between w-full bg-white border ${isTableDropdownOpen ? "border-[#4180ab] ring-4 ring-[#4180ab]/10" : "border-slate-200"} text-slate-700 rounded-xl px-4 py-3 outline-none font-bold shadow-sm hover:border-[#4180ab]/50 transition-all cursor-pointer`}
              >
                <div className="flex items-center gap-3 truncate">
                  <div className="p-1.5 bg-[#4180ab]/10 rounded-md">
                    <Database className="w-4 h-4 text-[#4180ab] shrink-0" />
                  </div>
                  <span className="truncate text-sm">
                    Tabela: {tabelaAtiva.nome}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-300 shrink-0 ${isTableDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isTableDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-100 shadow-2xl rounded-xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200 max-h-72 overflow-y-auto custom-scrollbar">
                  <div className="p-1.5">
                    {TABELAS.map((tabela) => {
                      const isSelected = tabelaAtiva.id === tabela.id;
                      return (
                        <button
                          key={tabela.id}
                          onClick={() => {
                            setTabelaAtiva(tabela);
                            setIsTableDropdownOpen(false);
                          }}
                          className={`flex items-center justify-between w-full px-3 py-2.5 text-sm text-left rounded-lg transition-all cursor-pointer ${isSelected ? "bg-[#4180ab] text-white shadow-md font-bold" : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 font-medium"}`}
                        >
                          <span className="truncate">{tabela.nome}</span>
                          {isSelected && (
                            <Check className="w-4 h-4 text-white" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            <button
              onClick={fetchDados}
              disabled={loading}
              className="flex items-center justify-center gap-2 sm:w-auto w-full px-5 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 hover:shadow-md transition-all shadow-sm disabled:opacity-50 text-sm font-bold group"
              title="Atualizar Dados"
            >
              <RefreshCw
                className={`size-4 text-[#4180ab] group-hover:rotate-180 transition-transform duration-500 ${loading ? "animate-spin" : ""}`}
              />
              <span>Atualizar Dados</span>
            </button>
          </div>

          {/* MENSAGENS DE STATUS */}
          {mensagem.texto && (
            <div
              className={`p-4 rounded-2xl flex items-start sm:items-center gap-3 border shadow-sm animate-in slide-in-from-top-2 relative z-10 ${mensagem.tipo === "sucesso" ? "bg-emerald-50/80 backdrop-blur-sm border-emerald-200 text-emerald-800" : "bg-red-50/80 backdrop-blur-sm border-red-200 text-red-800"}`}
            >
              <div
                className={`p-2 rounded-full ${mensagem.tipo === "sucesso" ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"}`}
              >
                {mensagem.tipo === "sucesso" ? (
                  <CheckCircle2 className="size-5 shrink-0" />
                ) : (
                  <AlertCircle className="size-5 shrink-0" />
                )}
              </div>
              <span className="font-bold text-sm">{mensagem.texto}</span>
            </div>
          )}

          {/* MINI DOCUMENTAÇÃO (Mantido o z-index baixo) */}
          <div className="bg-gradient-to-br from-white to-slate-50 border border-slate-200/80 shadow-[0_4px_20px_rgb(0,0,0,0.03)] rounded-2xl overflow-hidden relative z-10">
            <button
              type="button"
              onClick={() => setIsDocOpen((v) => !v)}
              className="w-full flex items-center justify-between gap-3 px-5 py-4 hover:bg-white/50 transition-colors cursor-pointer text-left"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="p-2.5 bg-gradient-to-br from-[#4180ab] to-[#32678c] rounded-xl shadow-md">
                  <BookOpen className="size-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-base font-bold text-slate-800 truncate">
                    Regras de Nomenclatura para Importação
                  </p>
                  <p className="text-sm text-slate-500 truncate mt-0.5">
                    Como o sistema identifica e distribui os arquivos SINAN
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden sm:inline text-xs font-bold text-[#4180ab] bg-[#4180ab]/10 px-3 py-1.5 rounded-lg">
                  {isDocOpen ? "Fechar regras" : "Visualizar regras"}
                </span>
                <div
                  className={`p-1.5 rounded-full bg-slate-100 transition-transform duration-300 ${isDocOpen ? "rotate-180" : ""}`}
                >
                  <ChevronDown className="size-4 text-slate-500" />
                </div>
              </div>
            </button>
            {isDocOpen && (
              <div className="border-t border-slate-100 p-5 sm:p-6 space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex items-start gap-4 p-4 bg-amber-50 border border-amber-200/60 rounded-xl shadow-inner">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Info className="size-5 text-amber-600 shrink-0" />
                  </div>
                  <div className="text-sm text-amber-900 leading-relaxed">
                    <p className="font-bold mb-1 text-base">
                      O nome do arquivo define a tabela de destino.
                    </p>
                    <p>
                      O sistema varre o nome do arquivo antes da extensão para
                      identificar a doença. Certifique-se de que o arquivo
                      comece com o prefixo correto listado abaixo.
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-5 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                          Prefixo
                        </th>
                        <th className="px-5 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                          Tabela Destino
                        </th>
                        <th className="px-5 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                          Exemplo
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {REGRAS_NOMENCLATURA.map((regra) => (
                        <tr
                          key={regra.prefixo}
                          className="hover:bg-slate-50/80 transition-colors"
                        >
                          <td className="px-5 py-3">
                            <code className="px-2.5 py-1 bg-[#4180ab]/10 text-[#4180ab] text-xs font-bold rounded-md font-mono border border-[#4180ab]/20">
                              {regra.prefixo}
                            </code>
                          </td>
                          <td className="px-5 py-3 text-slate-700 font-bold">
                            {regra.tabela}
                          </td>
                          <td className="px-5 py-3 text-slate-500 font-mono text-xs">
                            {regra.exemplo}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* CARD PRINCIPAL DA TABELA (z-index médio) */}
          <div className="bg-white border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-3xl flex flex-col overflow-hidden md:h-[calc(100vh-320px)] md:min-h-160 relative z-20">
            {/* ACTION BAR */}
            <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col xl:flex-row gap-4 bg-gradient-to-r from-slate-50 to-white items-start xl:items-center justify-between relative">
              {/* Barra de Pesquisa */}
              <div className="relative w-full xl:w-80 shrink-0">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="text-slate-400 size-5" />
                </div>
                <input
                  type="text"
                  placeholder="Buscar em todos os registros..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm shadow-sm focus:outline-none focus:border-[#4180ab] focus:ring-4 focus:ring-[#4180ab]/10 transition-all font-medium"
                />
              </div>

              {/* Container dos Botões de Ação */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-row md:flex-wrap md:justify-end gap-2 w-full xl:w-auto relative">
                {podeEditar && (
                  <>
                    {isAdmin && (
                      <button
                        onClick={handleSyncGoverno}
                        disabled={isSyncing}
                        className="w-full md:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0 cursor-pointer"
                      >
                        {isSyncing ? (
                          <RefreshCw className="size-4 animate-spin" />
                        ) : (
                          <Database className="size-4" />
                        )}{" "}
                        <span className="hidden sm:inline">Sincronizar</span>{" "}
                        DataSUS
                      </button>
                    )}
                    {isAdmin && (
                      <button
                        onClick={() => setIsReportModalOpen(true)}
                        className="w-full md:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                      >
                        <FileText className="size-4 shrink-0" /> Relatório PDF
                      </button>
                    )}
                    <button
                      onClick={() => setIsImportModalOpen(true)}
                      className="w-full md:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                    >
                      <Upload className="size-4 shrink-0" /> Importar
                    </button>
                    {podeExportar && (
                      <div
                        className="relative w-full md:w-auto"
                        ref={exportDropdownRef}
                      >
                        <button
                          type="button"
                          onClick={() => setIsExportDropdownOpen((v) => !v)}
                          disabled={!!isExporting || loading}
                          className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white px-4 py-2.5 cursor-pointer rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${isExportDropdownOpen ? "ring-4 ring-amber-500/20" : ""}`}
                        >
                          {isExporting ? (
                            <RefreshCw className="size-4 animate-spin" />
                          ) : (
                            <Download className="size-4 shrink-0" />
                          )}{" "}
                          {isExporting ? `Exportando...` : "Exportar"}{" "}
                          <ChevronDown
                            className={`size-3.5 transition-transform duration-300 ${isExportDropdownOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                        {isExportDropdownOpen && (
                          <div className="absolute top-full right-0 mt-2 w-72 bg-white border border-slate-100 shadow-2xl rounded-xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
                            <div className="p-1.5">
                              {FORMATOS_EXPORT.map((fmt) => (
                                <button
                                  key={fmt.id}
                                  onClick={() => handleExport(fmt.id)}
                                  disabled={!!isExporting}
                                  className="w-full flex items-center gap-3 px-3 py-3 text-left rounded-lg hover:bg-slate-50/80 transition-colors cursor-pointer disabled:opacity-50 group"
                                >
                                  <div
                                    className={`p-2.5 rounded-lg ${fmt.bg} shrink-0 group-hover:scale-110 transition-transform`}
                                  >
                                    <fmt.icon
                                      className={`size-5 ${fmt.accent}`}
                                    />
                                  </div>
                                  <div>
                                    <p className="text-sm font-bold text-slate-800">
                                      {fmt.label}
                                    </p>
                                    <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                                      {fmt.desc}
                                    </p>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    <button
                      onClick={() => handleOpenModal()}
                      className="w-full md:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-[#4180ab] to-[#32678c] hover:from-[#32678c] hover:to-[#1e4560] text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                    >
                      <Plus className="size-4 shrink-0" /> Adicionar
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* === MOBILE: Layout de Textos (Cards) === */}
            <div className="md:hidden divide-y divide-slate-100 bg-slate-50/30">
              {loading && dados.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-sm font-medium">
                  <RefreshCw className="size-8 animate-spin mx-auto mb-3 text-[#4180ab]" />
                  Carregando registros...
                </div>
              ) : dadosFiltrados.length === 0 ? (
                <div className="p-8 text-center text-slate-400 font-bold text-sm">
                  Nenhum registro encontrado.
                </div>
              ) : (
                dadosFiltrados.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 space-y-4 bg-white m-3 rounded-2xl shadow-sm border border-slate-100"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-slate-50 pb-3">
                      <span className="inline-flex items-center px-2.5 py-1 bg-[#4180ab]/10 text-[#4180ab] text-xs font-black rounded-lg tracking-wider">
                        #{item.id}
                      </span>
                      {podeEditar ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleOpenModal(item)}
                            className="p-2 text-blue-600 bg-blue-50/80 rounded-lg active:scale-95 transition-transform hover:bg-blue-100"
                            title="Editar"
                          >
                            <Edit className="size-4" />
                          </button>
                          {isAdmin && (
                            <button
                              onClick={() => handleDelete(item.id)}
                              className="p-2 text-red-600 bg-red-50/80 rounded-lg active:scale-95 transition-transform hover:bg-red-100"
                              title="Excluir"
                            >
                              <Trash2 className="size-4" />
                            </button>
                          )}
                        </div>
                      ) : (
                        <span className="text-slate-300 text-[10px] font-bold uppercase tracking-wider bg-slate-50 px-2 py-1 rounded-md">
                          leitura
                        </span>
                      )}
                    </div>

                    <dl className="grid grid-cols-1 gap-2">
                      {colunas.map((col) => (
                        <div
                          key={col}
                          className="flex flex-col gap-0.5 text-sm"
                        >
                          <dt className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">
                            {col.replace(/_/g, " ")}
                          </dt>
                          <dd className="text-slate-700 font-medium break-words min-w-0 bg-slate-50/50 px-3 py-1.5 rounded-md border border-slate-100">
                            {item[col] || (
                              <span className="text-slate-300 italic font-normal">
                                vazio
                              </span>
                            )}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))
              )}
            </div>

            {/* === DESKTOP: Tabela === */}
            <div className="hidden md:block flex-1 overflow-auto custom-scrollbar">
              <table className="w-full text-left border-collapse min-w-200">
                <thead className="bg-slate-50/90 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200 shadow-sm">
                  <tr>
                    <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest">
                      ID
                    </th>
                    {colunas.map((col) => (
                      <th
                        key={col}
                        className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap"
                      >
                        {col.replace(/_/g, " ")}
                      </th>
                    ))}
                    <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest text-right">
                      AÇÕES
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {loading && dados.length === 0 ? (
                    <tr>
                      <td
                        colSpan={colunas.length + 2}
                        className="px-6 py-16 text-center text-slate-400 font-medium"
                      >
                        <RefreshCw className="size-8 animate-spin mx-auto mb-3 text-[#4180ab]" />
                        Carregando dados do servidor...
                      </td>
                    </tr>
                  ) : dadosFiltrados.length === 0 ? (
                    <tr>
                      <td
                        colSpan={colunas.length + 2}
                        className="px-6 py-16 text-center text-slate-400 font-bold"
                      >
                        Nenhum registro encontrado.
                      </td>
                    </tr>
                  ) : (
                    dadosFiltrados.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-[#4180ab]/[0.03] transition-colors group"
                      >
                        <td className="px-6 py-4 text-sm font-black text-[#4180ab]">
                          #{item.id}
                        </td>
                        {colunas.map((col) => (
                          <td
                            key={col}
                            className="px-6 py-4 text-sm text-slate-600 font-medium max-w-50 truncate group-hover:text-slate-900 transition-colors"
                          >
                            {item[col] || (
                              <span className="text-slate-300 italic"></span>
                            )}
                          </td>
                        ))}
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          {podeEditar ? (
                            <div className="flex justify-end gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={() => handleOpenModal(item)}
                                className="p-2 text-blue-600 bg-blue-50/50 rounded-lg hover:bg-blue-100 hover:shadow-sm transition-all"
                              >
                                <Edit className="size-4" />
                              </button>
                              {isAdmin && (
                                <button
                                  onClick={() => handleDelete(item.id)}
                                  className="p-2 text-red-600 bg-red-50/50 rounded-lg hover:bg-red-100 hover:shadow-sm transition-all"
                                >
                                  <Trash2 className="size-4" />
                                </button>
                              )}
                            </div>
                          ) : (
                            <span className="text-slate-300 text-xs font-medium italic">
                              somente leitura
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50/80 text-sm text-slate-500 font-bold flex items-center justify-between relative z-10">
              <span>Exibindo {dadosFiltrados.length} registro(s)</span>
              <span className="flex items-center gap-1.5">
                <Database className="size-4 text-slate-400" />
                Tabela: {tabelaAtiva.nome}
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Modals ... (Mantidos iguais, o z-index deles é fixed z-50 e já funcionam bem) */}
      {/* Modal Import */}
      {isImportModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full sm:max-w-md flex flex-col animate-in slide-in-from-bottom-8 sm:zoom-in-95 duration-300 max-h-[90vh]">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50 rounded-t-3xl sm:rounded-t-3xl">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <FileUp className="size-5 text-emerald-600" />
                </div>
                Importar SINAN
              </h3>
              <button
                onClick={() => {
                  setIsImportModalOpen(false);
                  setUploadFile(null);
                }}
                className="text-slate-400 hover:text-slate-600 bg-white hover:bg-slate-100 p-2 rounded-full shadow-sm transition-all"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="p-6 text-center overflow-y-auto custom-scrollbar">
              <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl flex flex-col items-center justify-center gap-1 shadow-inner">
                <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-1">
                  Tabela de Destino
                </p>
                <div className="flex items-center gap-2">
                  <Database className="size-5 text-blue-700" />
                  <strong className="text-lg text-blue-900">
                    {tabelaAtiva.nome}
                  </strong>
                </div>
              </div>

              <p className="text-sm text-slate-500 mb-6 font-medium">
                Selecione o arquivo do SINAN abaixo. O sistema lerá os dados e
                os inserirá diretamente na tabela selecionada.
              </p>

              <label
                htmlFor="dropzone-file"
                className={`flex flex-col items-center justify-center w-full h-44 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 ${
                  uploadFile
                    ? "border-emerald-400 bg-emerald-50/50 shadow-[0_0_20px_rgba(52,211,153,0.15)]"
                    : "border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-[#4180ab]/50"
                }`}
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  {uploadFile ? (
                    <div className="p-3 bg-emerald-100 rounded-full mb-3 shadow-sm">
                      <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                    </div>
                  ) : (
                    <div className="p-3 bg-white shadow-sm rounded-full mb-3">
                      <Upload className="w-8 h-8 text-[#4180ab]" />
                    </div>
                  )}
                  <p className="mb-1 text-base text-slate-700 font-bold">
                    {uploadFile
                      ? "Arquivo Selecionado"
                      : "Clique para selecionar"}
                  </p>
                  <p className="text-xs text-slate-500 font-medium">
                    {uploadFile
                      ? uploadFile.name
                      : "Formatos suportados: DBF, XLS, XLSX ou CSV"}
                  </p>
                </div>
                <input
                  id="dropzone-file"
                  type="file"
                  className="hidden"
                  accept=".dbf, .xls, .xlsx, .csv"
                  onChange={(e) => setUploadFile(e.target.files[0])}
                />
              </label>

              {uploadFile &&
                !REGRAS_NOMENCLATURA.some((regra) =>
                  uploadFile.name.toLowerCase().includes(regra.prefixo),
                ) && (
                  <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3 text-left shadow-sm animate-in fade-in">
                    <AlertCircle className="size-5 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-800 leading-relaxed font-medium">
                      <strong className="text-amber-900 block mb-1">
                        Atenção ao Nome do Arquivo
                      </strong>{" "}
                      O nome deste arquivo não segue o padrão SINAN (ex:{" "}
                      <code>deng26.dbf</code>). Como você já selecionou a tabela{" "}
                      <strong>{tabelaAtiva.nome}</strong> manualmente, os dados
                      serão importados nela, mas verifique se o arquivo está
                      correto.
                    </p>
                  </div>
                )}
            </div>

            <div className="p-5 border-t border-slate-100 flex flex-col-reverse sm:flex-row justify-end gap-3 bg-slate-50/50 rounded-b-3xl">
              <button
                type="button"
                onClick={() => {
                  setIsImportModalOpen(false);
                  setUploadFile(null);
                }}
                className="w-full sm:w-auto px-6 py-3 text-sm font-bold text-slate-600 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
              >
                Cancelar
              </button>
              <button
                onClick={handleFileUpload}
                disabled={isUploading || !uploadFile}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl hover:from-emerald-500 hover:to-emerald-600 shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploading ? (
                  <RefreshCw className="size-4 animate-spin" />
                ) : (
                  <Save className="size-4" />
                )}{" "}
                {isUploading ? "Processando..." : "Iniciar Importação"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal CRUD */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full sm:max-w-2xl max-h-[95vh] sm:max-h-[90vh] flex flex-col animate-in slide-in-from-bottom-8 sm:zoom-in-95 duration-300">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50 rounded-t-3xl sm:rounded-t-3xl shrink-0">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-3 truncate pr-2">
                <div
                  className={`p-2 rounded-lg ${editingId ? "bg-blue-100 text-blue-600" : "bg-emerald-100 text-emerald-600"}`}
                >
                  {editingId ? (
                    <Edit className="size-5" />
                  ) : (
                    <Plus className="size-5" />
                  )}
                </div>
                <span className="truncate">
                  {editingId ? "Editar Registro" : "Novo Registro"}
                  <span className="text-slate-400 mx-2">|</span>
                  <span className="text-[#4180ab]">{tabelaAtiva.nome}</span>
                </span>
              </h3>
              <button
                onClick={handleCloseModal}
                className="text-slate-400 hover:text-slate-600 bg-white hover:bg-slate-100 p-2 rounded-full shadow-sm transition-all shrink-0"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar bg-slate-50/30">
              <form
                id="recordForm"
                onSubmit={handleSave}
                className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                {colunas.map((col) => {
                  const label = col.replace(/_/g, " ").toUpperCase();
                  const type =
                    col.includes("data") || col.includes("dt")
                      ? "date"
                      : "text";
                  return (
                    <div key={col} className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 tracking-wide ml-1">
                        {label}
                      </label>
                      <input
                        type={type}
                        name={col}
                        value={formData[col] || ""}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 shadow-sm focus:outline-none focus:border-[#4180ab] focus:ring-4 focus:ring-[#4180ab]/10 transition-all font-medium"
                        placeholder={`Inserir ${label.toLowerCase()}...`}
                      />
                    </div>
                  );
                })}
              </form>
            </div>
            <div className="p-5 border-t border-slate-100 flex flex-col-reverse sm:flex-row justify-end gap-3 bg-white rounded-b-3xl shrink-0">
              <button
                type="button"
                onClick={handleCloseModal}
                className="w-full sm:w-auto px-6 py-3 text-sm font-bold text-slate-600 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
              >
                Cancelar
              </button>
              <button
                type="submit"
                form="recordForm"
                disabled={loading}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 text-sm font-bold text-white bg-gradient-to-r from-[#4180ab] to-[#32678c] rounded-xl hover:from-[#32678c] hover:to-[#1e4560] shadow-md hover:shadow-lg transition-all disabled:opacity-50"
              >
                {loading ? (
                  <RefreshCw className="size-4 animate-spin" />
                ) : (
                  <Save className="size-4" />
                )}{" "}
                Salvar Dados
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DO RELATÓRIO */}
      {isReportModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full sm:max-w-md flex flex-col animate-in slide-in-from-bottom-8 sm:zoom-in-95 duration-300">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50 rounded-t-3xl sm:rounded-t-3xl">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                  <FileText className="size-5" />
                </div>
                Gerar Relatório
              </h3>
              <button
                onClick={() => setIsReportModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 bg-white hover:bg-slate-100 p-2 rounded-full shadow-sm transition-all"
              >
                <X className="size-5 cursor-pointer" />
              </button>
            </div>
            <form onSubmit={handleDownloadReport} className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 tracking-wide uppercase ml-1">
                    Mês de Referência
                  </label>
                  <select
                    value={reportData.mes}
                    onChange={(e) =>
                      setReportData({ ...reportData, mes: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all cursor-pointer font-medium"
                  >
                    <option value="todos">Todos (Anual)</option>
                    <option value={1}>Janeiro</option>
                    <option value={2}>Fevereiro</option>
                    <option value={3}>Março</option>
                    <option value={4}>Abril</option>
                    <option value={5}>Maio</option>
                    <option value={6}>Junho</option>
                    <option value={7}>Julho</option>
                    <option value={8}>Agosto</option>
                    <option value={9}>Setembro</option>
                    <option value={10}>Outubro</option>
                    <option value={11}>Novembro</option>
                    <option value={12}>Dezembro</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 tracking-wide uppercase ml-1">
                    Ano
                  </label>
                  <input
                    type="number"
                    min="2020"
                    max="2100"
                    value={reportData.ano}
                    onChange={(e) =>
                      setReportData({
                        ...reportData,
                        ano: Number(e.target.value),
                      })
                    }
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1.5" ref={agravoDropdownRef}>
                <label className="text-xs font-bold text-slate-500 tracking-wide uppercase ml-1">
                  Agravo / Endemia
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setIsAgravoDropdownOpen(!isAgravoDropdownOpen)
                    }
                    className={`flex items-center justify-between w-full bg-white border ${isAgravoDropdownOpen ? "border-indigo-500 ring-4 ring-indigo-500/10" : "border-slate-200"} text-slate-800 rounded-xl px-4 py-3 text-sm shadow-sm outline-none transition-all cursor-pointer font-medium`}
                  >
                    <span className="truncate">
                      {reportData.agravo === "geral"
                        ? "Panorama Geral (Todas)"
                        : reportData.agravo === "dengue"
                          ? "Dengue"
                          : reportData.agravo === "tuberculose"
                            ? "Tuberculose"
                            : reportData.agravo === "sifilis"
                              ? "Sífilis"
                              : reportData.agravo === "hanseniase"
                                ? "Hanseníase"
                                : reportData.agravo === "chagas"
                                  ? "Chagas"
                                  : reportData.agravo === "hepatite"
                                    ? "Hepatite"
                                    : reportData.agravo === "aids"
                                      ? "AIDS Adulto"
                                      : reportData.agravo === "violencia"
                                        ? "Violência Doméstica"
                                        : reportData.agravo ===
                                            "animais_peconhentos"
                                          ? "Animais Peçonhentos"
                                          : reportData.agravo === "intoxicacao"
                                            ? "Intoxicação"
                                            : reportData.agravo ===
                                                "leishmaniose"
                                              ? "Leishmaniose"
                                              : reportData.agravo}
                    </span>
                    <ChevronDown
                      className={`size-4 text-slate-400 transition-transform duration-300 ${isAgravoDropdownOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isAgravoDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-100 shadow-2xl rounded-xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200 max-h-60 overflow-y-auto custom-scrollbar">
                      <div className="p-1.5">
                        {[
                          { id: "geral", nome: "Panorama Geral (Todas)" },
                          { id: "dengue", nome: "Dengue" },
                          { id: "tuberculose", nome: "Tuberculose" },
                          { id: "sifilis", nome: "Sífilis" },
                          { id: "hanseniase", nome: "Hanseníase" },
                          { id: "chagas", nome: "Chagas" },
                          { id: "hepatite", nome: "Hepatite" },
                          { id: "aids", nome: "AIDS Adulto" },
                          { id: "violencia", nome: "Violência Doméstica" },
                          {
                            id: "animais_peconhentos",
                            nome: "Animais Peçonhentos",
                          },
                          { id: "intoxicacao", nome: "Intoxicação" },
                          { id: "leishmaniose", nome: "Leishmaniose" },
                        ].map((opt) => {
                          const isSelected = reportData.agravo === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => {
                                setReportData({
                                  ...reportData,
                                  agravo: opt.id,
                                });
                                setIsAgravoDropdownOpen(false);
                              }}
                              className={`flex items-center justify-between w-full px-3 py-2.5 text-sm text-left rounded-lg transition-all cursor-pointer ${isSelected ? "bg-indigo-600 text-white font-bold shadow-md" : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 font-medium"}`}
                            >
                              <span className="truncate">{opt.nome}</span>
                              {isSelected && (
                                <Check className="size-4 text-white" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="p-4 bg-indigo-50/80 border border-indigo-100 rounded-xl text-xs text-indigo-800 leading-relaxed font-medium flex gap-2 shadow-inner">
                <Info className="size-5 shrink-0 text-indigo-500" />O sistema
                vai compilar os dados consolidados do período selecionado e
                gerar um arquivo PDF pronto para impressão.
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsReportModalOpen(false)}
                  className="w-full sm:w-auto px-6 py-3 text-sm font-bold text-slate-600 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isGeneratingReport}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-xl hover:from-indigo-500 hover:to-indigo-600 shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGeneratingReport ? (
                    <RefreshCw className="size-4 animate-spin" />
                  ) : (
                    <Download className="size-4" />
                  )}{" "}
                  {isGeneratingReport ? "Gerando..." : "Baixar PDF"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; } .custom-scrollbar::-webkit-scrollbar-track { background: transparent; } .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; } .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }`,
        }}
      />
    </div>
  );
}
