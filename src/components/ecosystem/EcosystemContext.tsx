"use client";

import React, { createContext, useContext, useState } from "react";
import type {
  AdminRoleName,
  BusinessCategoryRecord,
  ClientRecord,
  CompanyProfileConfig,
  DealRecord,
  DocumentRecord,
  EmployeeRecord,
  FollowUpRecord,
  LeadRecord,
  LeadStatus,
  MeetingRecord,
  PackageTierRecord,
  PresentationRecord,
  PresentationShareState,
  ProjectRecord,
  ProjectStatus,
  ProposalRecord,
  QuotationRecord,
  ServiceCatalogItem,
  TaskRecord,
  TaskStatus,
} from "@/lib/ecosystem-types";
import {
  INITIAL_CATEGORIES,
  INITIAL_CLIENTS,
  INITIAL_COMPANY_PROFILE,
  INITIAL_DEALS,
  INITIAL_DOCUMENTS,
  INITIAL_EMPLOYEES,
  INITIAL_FOLLOWUPS,
  INITIAL_LEADS,
  INITIAL_MEETINGS,
  INITIAL_PACKAGES,
  INITIAL_PRESENTATIONS,
  INITIAL_PROJECTS,
  INITIAL_PROPOSALS,
  INITIAL_QUOTATIONS,
  INITIAL_SERVICES_CATALOG,
  INITIAL_TASKS,
} from "@/lib/ecosystem-mock";

interface EcosystemContextValue {
  rolePreview: AdminRoleName;
  setRolePreview: (role: AdminRoleName) => void;
  categories: BusinessCategoryRecord[];
  addCategory: (cat: Omit<BusinessCategoryRecord, "id" | "isDemo">) => void;
  clients: ClientRecord[];
  addClient: (client: Omit<ClientRecord, "id" | "activities" | "workCompleted" | "workPending" | "isDemo">) => void;
  updateClient: (id: string, patch: Partial<ClientRecord>) => void;
  leads: LeadRecord[];
  addLead: (lead: Omit<LeadRecord, "id" | "createdAt" | "isDemo">) => void;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  followUps: FollowUpRecord[];
  addFollowUp: (fu: Omit<FollowUpRecord, "id" | "isDemo">) => void;
  toggleFollowUpComplete: (id: string) => void;
  meetings: MeetingRecord[];
  addMeeting: (mtg: Omit<MeetingRecord, "id" | "isDemo">) => void;
  deals: DealRecord[];
  updateDealStage: (id: string, stage: DealRecord["stage"]) => void;
  projects: ProjectRecord[];
  updateProjectStatus: (id: string, status: ProjectStatus, progress?: number) => void;
  tasks: TaskRecord[];
  addTask: (task: Omit<TaskRecord, "id" | "isDemo">) => void;
  updateTaskStatus: (id: string, status: TaskStatus) => void;
  employees: EmployeeRecord[];
  addEmployee: (emp: Omit<EmployeeRecord, "id" | "isRealTeamMember">) => void;
  services: ServiceCatalogItem[];
  updateServicePrice: (id: string, price: number | null) => void;
  packages: PackageTierRecord[];
  updatePackagePrice: (id: string, price: number | null) => void;
  proposals: ProposalRecord[];
  addProposal: (prop: Omit<ProposalRecord, "id" | "updatedAt" | "isDemo">) => void;
  quotations: QuotationRecord[];
  addQuotation: (quote: Omit<QuotationRecord, "id" | "createdAt" | "isDemo">) => void;
  updateQuotationStatus: (id: string, status: QuotationRecord["status"]) => void;
  documents: DocumentRecord[];
  addDocument: (doc: Omit<DocumentRecord, "id" | "updatedAt" | "isDemo">) => void;
  presentations: PresentationRecord[];
  addPresentation: (pres: Omit<PresentationRecord, "id" | "updatedAt" | "isDemo">) => void;
  updatePresentationShareState: (id: string, state: PresentationShareState) => void;
  companyConfig: CompanyProfileConfig;
  updateCompanyConfig: (patch: Partial<CompanyProfileConfig>) => void;
}

const EcosystemContext = createContext<EcosystemContextValue | null>(null);

export function EcosystemProvider({ children }: { children: React.ReactNode }) {
  const [rolePreview, setRolePreview] = useState<AdminRoleName>("Super Admin");
  const [categories, setCategories] =
    useState<BusinessCategoryRecord[]>(INITIAL_CATEGORIES);
  const [clients, setClients] = useState<ClientRecord[]>(INITIAL_CLIENTS);
  const [leads, setLeads] = useState<LeadRecord[]>(INITIAL_LEADS);
  const [followUps, setFollowUps] =
    useState<FollowUpRecord[]>(INITIAL_FOLLOWUPS);
  const [meetings, setMeetings] = useState<MeetingRecord[]>(INITIAL_MEETINGS);
  const [deals, setDeals] = useState<DealRecord[]>(INITIAL_DEALS);
  const [projects, setProjects] = useState<ProjectRecord[]>(INITIAL_PROJECTS);
  const [tasks, setTasks] = useState<TaskRecord[]>(INITIAL_TASKS);
  const [employees, setEmployees] =
    useState<EmployeeRecord[]>(INITIAL_EMPLOYEES);
  const [services, setServices] =
    useState<ServiceCatalogItem[]>(INITIAL_SERVICES_CATALOG);
  const [packages, setPackages] =
    useState<PackageTierRecord[]>(INITIAL_PACKAGES);
  const [proposals, setProposals] =
    useState<ProposalRecord[]>(INITIAL_PROPOSALS);
  const [quotations, setQuotations] =
    useState<QuotationRecord[]>(INITIAL_QUOTATIONS);
  const [documents, setDocuments] =
    useState<DocumentRecord[]>(INITIAL_DOCUMENTS);
  const [presentations, setPresentations] = useState<PresentationRecord[]>(
    INITIAL_PRESENTATIONS
  );
  const [companyConfig, setCompanyConfig] = useState<CompanyProfileConfig>(
    INITIAL_COMPANY_PROFILE
  );

  const addCategory: EcosystemContextValue["addCategory"] = (cat) => {
    setCategories((prev) => [
      { ...cat, id: `cat-${Date.now()}`, isDemo: true },
      ...prev,
    ]);
  };

  const addClient: EcosystemContextValue["addClient"] = (client) => {
    setClients((prev) => [
      {
        ...client,
        id: `cli-${Date.now()}`,
        workCompleted: ["Onboarding brief logged (Demo UI state)"],
        workPending: ["Kickoff review"],
        activities: [
          {
            id: `act-${Date.now()}`,
            date: new Date().toISOString().slice(0, 10),
            type: "Note",
            summary: "Demo client record added inside frontend session state.",
          },
        ],
        isDemo: true,
      },
      ...prev,
    ]);
  };

  const updateClient: EcosystemContextValue["updateClient"] = (id, patch) => {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
  };

  const addLead: EcosystemContextValue["addLead"] = (lead) => {
    setLeads((prev) => [
      {
        ...lead,
        id: `lead-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
        isDemo: true,
      },
      ...prev,
    ]);
  };

  const updateLeadStatus: EcosystemContextValue["updateLeadStatus"] = (
    id,
    status
  ) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  };

  const addFollowUp: EcosystemContextValue["addFollowUp"] = (fu) => {
    setFollowUps((prev) => [
      { ...fu, id: `fu-${Date.now()}`, isDemo: true },
      ...prev,
    ]);
  };

  const toggleFollowUpComplete: EcosystemContextValue["toggleFollowUpComplete"] =
    (id) => {
      setFollowUps((prev) =>
        prev.map((f) =>
          f.id === id
            ? {
                ...f,
                state: f.state === "Completed" ? "Upcoming" : "Completed",
              }
            : f
        )
      );
    };

  const addMeeting: EcosystemContextValue["addMeeting"] = (mtg) => {
    setMeetings((prev) => [
      { ...mtg, id: `mtg-${Date.now()}`, isDemo: true },
      ...prev,
    ]);
  };

  const updateDealStage: EcosystemContextValue["updateDealStage"] = (
    id,
    stage
  ) => {
    setDeals((prev) => prev.map((d) => (d.id === id ? { ...d, stage } : d)));
  };

  const updateProjectStatus: EcosystemContextValue["updateProjectStatus"] = (
    id,
    status,
    progress
  ) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              status,
              progressPercent:
                typeof progress === "number"
                  ? progress
                  : status === "Completed"
                    ? 100
                    : status === "Not started"
                      ? 0
                      : p.progressPercent,
            }
          : p
      )
    );
  };

  const addTask: EcosystemContextValue["addTask"] = (task) => {
    setTasks((prev) => [
      { ...task, id: `tsk-${Date.now()}`, isDemo: true },
      ...prev,
    ]);
  };

  const updateTaskStatus: EcosystemContextValue["updateTaskStatus"] = (
    id,
    status
  ) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const addEmployee: EcosystemContextValue["addEmployee"] = (emp) => {
    setEmployees((prev) => [
      ...prev,
      { ...emp, id: `emp-${Date.now()}`, isRealTeamMember: false },
    ]);
  };

  const updateServicePrice: EcosystemContextValue["updateServicePrice"] = (
    id,
    price
  ) => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              basePriceApproved: price,
              pricingStatus:
                price !== null ? "Custom Quote" : "Awaiting Owner Approval",
            }
          : s
      )
    );
  };

  const updatePackagePrice: EcosystemContextValue["updatePackagePrice"] = (
    id,
    price
  ) => {
    setPackages((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, approvedPriceInr: price, isDemoPrice: price !== null }
          : p
      )
    );
  };

  const addProposal: EcosystemContextValue["addProposal"] = (prop) => {
    setProposals((prev) => [
      {
        ...prop,
        id: `prop-${Date.now()}`,
        updatedAt: new Date().toISOString().slice(0, 10),
        isDemo: true,
      },
      ...prev,
    ]);
  };

  const addQuotation: EcosystemContextValue["addQuotation"] = (quote) => {
    setQuotations((prev) => [
      {
        ...quote,
        id: `qt-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
        isDemo: true,
      },
      ...prev,
    ]);
  };

  const updateQuotationStatus: EcosystemContextValue["updateQuotationStatus"] =
    (id, status) => {
      setQuotations((prev) =>
        prev.map((q) => (q.id === id ? { ...q, status } : q))
      );
    };

  const addDocument: EcosystemContextValue["addDocument"] = (doc) => {
    setDocuments((prev) => [
      {
        ...doc,
        id: `doc-${Date.now()}`,
        updatedAt: new Date().toISOString().slice(0, 10),
        isDemo: true,
      },
      ...prev,
    ]);
  };

  const addPresentation: EcosystemContextValue["addPresentation"] = (pres) => {
    setPresentations((prev) => [
      {
        ...pres,
        id: `pres-${Date.now()}`,
        updatedAt: new Date().toISOString().slice(0, 10),
        isDemo: true,
      },
      ...prev,
    ]);
  };

  const updatePresentationShareState: EcosystemContextValue["updatePresentationShareState"] =
    (id, shareState) => {
      setPresentations((prev) =>
        prev.map((p) => (p.id === id ? { ...p, shareState } : p))
      );
    };

  const updateCompanyConfig: EcosystemContextValue["updateCompanyConfig"] = (
    patch
  ) => {
    setCompanyConfig((prev) => ({ ...prev, ...patch }));
  };

  return (
    <EcosystemContext.Provider
      value={{
        rolePreview,
        setRolePreview,
        categories,
        addCategory,
        clients,
        addClient,
        updateClient,
        leads,
        addLead,
        updateLeadStatus,
        followUps,
        addFollowUp,
        toggleFollowUpComplete,
        meetings,
        addMeeting,
        deals,
        updateDealStage,
        projects,
        updateProjectStatus,
        tasks,
        addTask,
        updateTaskStatus,
        employees,
        addEmployee,
        services,
        updateServicePrice,
        packages,
        updatePackagePrice,
        proposals,
        addProposal,
        quotations,
        addQuotation,
        updateQuotationStatus,
        documents,
        addDocument,
        presentations,
        addPresentation,
        updatePresentationShareState,
        companyConfig,
        updateCompanyConfig,
      }}
    >
      {children}
    </EcosystemContext.Provider>
  );
}

export function useEcosystem() {
  const ctx = useContext(EcosystemContext);
  if (!ctx) {
    throw new Error("useEcosystem must be used inside EcosystemProvider");
  }
  return ctx;
}
