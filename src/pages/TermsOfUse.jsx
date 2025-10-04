
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function TermsOfUse() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-300 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <Link to={createPageUrl('Home')} className="mb-8 inline-block">
          <Button variant="outline" className="gap-2 border-rose-700 text-rose-400 hover:bg-rose-800/20 hover:border-rose-600 rounded-full px-6 py-2">
            <ArrowLeft className="w-4 h-4" />
            Retour à l'accueil
          </Button>
        </Link>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 bg-clip-text text-transparent mb-6">
          Conditions d'Utilisation
        </h1>
        <div className="space-y-4 text-gray-400 prose prose-p:text-gray-400 prose-h2:text-gray-100">
          <p>Dernière mise à jour : 12 septembre 2025</p>
          <h2>1. ACCEPTATION DES CONDITIONS</h2>
          <p>
            En utilisant nos services, vous acceptez d'être lié par ces Conditions. Si vous n'acceptez pas d'être lié par ces Conditions, n'utilisez pas les services.
          </p>
          <h2>2. MODIFICATIONS DES CONDITIONS OU DES SERVICES</h2>
          <p>
            Nous pouvons mettre à jour les Conditions à tout moment, à notre seule discrétion. Si nous le faisons, nous vous en informerons soit en publiant les Conditions mises à jour sur le Site, soit par d'autres moyens de communication.
          </p>
          <h2>3. QUI PEUT UTILISER LES SERVICES</h2>
          <p>
            Vous ne pouvez utiliser les Services que si vous avez 18 ans ou plus, si vous êtes capable de conclure un contrat exécutoire avec Vidoza et si vous n'êtes pas interdit d'utiliser les Services en vertu de la loi applicable.
          </p>
        </div>
      </div>
    </div>
  );
}
