'use client';

import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getToken } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

interface Establishment {
  id: string;
  paytimeId?: number;
  name: string;
  email: string;
  document: string;
  status: 'active' | 'inactive' | 'pending';
  type?: string;
}

export function EstablishmentsGrid() {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    setToken(getToken());
  }, []);

  const { data: establishments = [], isLoading } = useQuery({
    queryKey: ['establishments'],
    queryFn: async () => {
      if (!token) return [];
      const response = await fetch('/api/establishments', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error('Failed to fetch establishments');
      const json = await response.json();
      return json.data || json;
    },
    enabled: !!token,
  });

  if (!token) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">Carregando...</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-64" />
        ))}
      </div>
    );
  }

  if (establishments.length === 0) {
    return (
      <div className="rounded-lg border-2 border-dashed border-slate-300 p-8 text-center">
        <p className="text-slate-500">Nenhum estabelecimento encontrado</p>
        <p className="text-sm text-slate-400 mt-2">
          Entre em contato com o suporte para importar seus estabelecimentos
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {establishments.map((establishment: Establishment) => (
        <Card key={establishment.id} className="p-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-lg text-slate-900">
                {establishment.name}
              </h3>
              <Badge
                variant={
                  establishment.status === 'active'
                    ? 'default'
                    : establishment.status === 'pending'
                    ? 'warning'
                    : 'secondary'
                }
              >
                {establishment.status === 'active' && 'Ativo'}
                {establishment.status === 'pending' && 'Pendente'}
                {establishment.status === 'inactive' && 'Inativo'}
              </Badge>
            </div>

            <div className="space-y-2 text-sm">
              <p className="text-slate-600">
                <span className="font-medium">Email:</span> {establishment.email}
              </p>
              <p className="text-slate-600">
                <span className="font-medium">CNPJ:</span> {establishment.document}
              </p>
              {establishment.type && (
                <p className="text-slate-600">
                  <span className="font-medium">Tipo:</span> {establishment.type}
                </p>
              )}
            </div>

            <Button className="w-full" variant="outline">
              Ver Detalhes
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
