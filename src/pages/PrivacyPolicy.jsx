
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function PrivacyPolicy() {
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
          Politique de Confidentialité
        </h1>
        <div className="space-y-4 text-gray-400 prose prose-p:text-gray-400 prose-h2:text-gray-100">
          <p>Dernière mise à jour : 12 septembre 2025</p>
          <p>
            Bienvenue chez Vidoza. Nous nous engageons à protéger vos informations personnelles et votre droit à la confidentialité. Si vous avez des questions ou des préoccupations concernant notre politique ou nos pratiques relatives à vos informations personnelles, veuillez nous contacter.
          </p>
          <h2>1. QUELLES INFORMATIONS COLLECTONS-NOUS</h2>
          <p>
            Nous collectons les informations personnelles que vous nous fournissez volontairement lorsque vous vous inscrivez sur l'application, exprimez un intérêt pour obtenir des informations sur nous ou nos produits et services, lorsque vous participez à des activités sur l'application ou nous contactez.
          </p>
          <h2>2. COMMENT UTILISONS-NOUS VOS INFORMATIONS</h2>
          <p>
            Nous utilisons les informations personnelles collectées via notre application à diverses fins commerciales décrites ci-dessous. Nous traitons vos informations personnelles à ces fins en nous appuyant sur nos intérêts commerciaux légitimes, pour conclure ou exécuter un contrat avec vous, avec votre consentement et/ou pour nous conformer à nos obligations légales.
          </p>
          <h2>3. VOS INFORMATIONS SERONT-ELLES PARTAGÉES</h2>
          <p>
            Nous ne partageons les informations qu'avec votre consentement, pour nous conformer aux lois, pour vous fournir des services, pour protéger vos droits ou pour remplir des obligations commerciales.
          </p>
        </div>
      </div>
    </div>
  );
}
