"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { clients as initialClients, type Client } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Check, Search, UserPlus, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ClientSelectorProps {
  onClientChange?: (client: Client | null) => void;
}

function matchesQuery(client: Client, query: string): boolean {
  const q = query.toLowerCase().trim();
  if (!q) return true;
  return (
    client.name.toLowerCase().includes(q) ||
    client.phone.replace(/\s/g, "").includes(q.replace(/\s/g, ""))
  );
}

export function ClientSelector({ onClientChange }: ClientSelectorProps) {
  const [clientList, setClientList] = useState<Client[]>(initialClients);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredClients = useMemo(() => {
    if (!searchQuery.trim()) return clientList;
    return clientList.filter((c) => matchesQuery(c, searchQuery));
  }, [clientList, searchQuery]);

  const noMatch =
    searchQuery.trim().length >= 2 && filteredClients.length === 0;

  useEffect(() => {
    onClientChange?.(selectedClient);
  }, [selectedClient]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectClient = (client: Client) => {
    setSelectedClient(client);
    setSearchQuery(client.name);
    setDropdownOpen(false);
    setShowCreateForm(false);
  };

  const clearSelection = () => {
    setSelectedClient(null);
    setSearchQuery("");
    setShowCreateForm(false);
    setNewName("");
    setNewPhone("");
    setNewEmail("");
  };

  const openCreateForm = () => {
    setNewName(searchQuery.trim());
    setNewPhone("");
    setNewEmail("");
    setShowCreateForm(true);
    setDropdownOpen(false);
  };

  const handleAddToDatabase = () => {
    const name = newName.trim();
    const phone = newPhone.trim();
    if (!name || !phone) return;

    const newClient: Client = {
      id: `new-${Date.now()}`,
      name,
      phone,
    };

    setClientList((prev) => [...prev, newClient]);
    selectClient(newClient);
    setNewPhone("");
    setNewEmail("");
  };

  if (selectedClient && !showCreateForm) {
    const isNewlyAdded = selectedClient.id.startsWith("new-");

    return (
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50/60 p-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-emerald-600" />
              <p className="font-medium text-slate-900">{selectedClient.name}</p>
              {isNewlyAdded && (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
                  Nouveau — ajouté à la base
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-slate-600">{selectedClient.phone}</p>
          </div>
          <button
            type="button"
            onClick={clearSelection}
            className="shrink-0 text-xs font-medium text-slate-500 hover:text-[#1e3a5f]"
          >
            Changer
          </button>
        </div>
        <p className="text-xs text-slate-500">
          Client sélectionné pour cette commande.
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="space-y-3">
      <div>
        <label className="mb-1 block text-xs font-medium text-slate-500">
          Rechercher un client existant
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            className="w-full pl-9"
            placeholder="Nom ou numéro de téléphone..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setDropdownOpen(true);
              setShowCreateForm(false);
            }}
            onFocus={() => setDropdownOpen(true)}
          />
        </div>
        <p className="mt-1.5 text-xs text-slate-400">
          Si le client n&apos;existe pas encore, vous pourrez l&apos;enregistrer
          dans la base avant de continuer la commande.
        </p>
      </div>

      {dropdownOpen && searchQuery.trim() && filteredClients.length > 0 && (
        <ul className="max-h-48 overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-sm">
          {filteredClients.map((client) => (
            <li key={client.id}>
              <button
                type="button"
                className="flex w-full flex-col items-start px-4 py-3 text-left transition hover:bg-slate-50"
                onClick={() => selectClient(client)}
              >
                <span className="text-sm font-medium text-slate-900">
                  {client.name}
                </span>
                <span className="text-xs text-slate-500">{client.phone}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {noMatch && !showCreateForm && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm font-medium text-amber-900">
            Aucun client trouvé pour « {searchQuery.trim()} »
          </p>
          <p className="mt-1 text-xs text-amber-800/80">
            Ce client n&apos;est pas encore dans votre base. Enregistrez-le
            maintenant pour poursuivre la commande.
          </p>
          <Button
            type="button"
            onClick={openCreateForm}
            className="mt-3 w-full sm:w-auto"
          >
            <UserPlus className="h-4 w-4" />
            Enregistrer ce client dans la base
          </Button>
        </div>
      )}

      {showCreateForm && (
        <div className="space-y-4 rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-emerald-900">
              Nouveau client — enregistrement dans la base
            </p>
            <button
              type="button"
              onClick={() => {
                setShowCreateForm(false);
                setNewName("");
                setNewPhone("");
                setNewEmail("");
              }}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
              Annuler
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Nom / Raison sociale *
              </label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Ex. Société Alpha"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Téléphone *
              </label>
              <input
                type="tel"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="+225 07 00 00 00 00"
                autoFocus
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Email
              </label>
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="contact@entreprise.sn"
              />
            </div>
          </div>
          <Button
            type="button"
            onClick={handleAddToDatabase}
            disabled={!newName.trim() || !newPhone.trim()}
            className={cn("w-full sm:w-auto")}
          >
            <UserPlus className="h-4 w-4" />
            Enregistrer et utiliser pour cette commande
          </Button>
        </div>
      )}

      {!searchQuery.trim() && !showCreateForm && (
        <button
          type="button"
          onClick={() => {
            setShowCreateForm(true);
            setNewName("");
          }}
          className="flex items-center gap-1.5 text-sm font-medium text-[#1e3a5f] hover:underline"
        >
          <UserPlus className="h-4 w-4" />
          Le client n&apos;est pas dans la liste ? Ajouter un nouveau client
        </button>
      )}
    </div>
  );
}
