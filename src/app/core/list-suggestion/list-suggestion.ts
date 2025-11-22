import { Component } from '@angular/core';
import { Suggestion } from './suggestion.model';

@Component({
  selector: 'app-list-suggestion',
  standalone: false,
  templateUrl: './list-suggestion.html',
  styleUrls: ['./list-suggestion.css'],
})
export class ListSuggestion {
  suggestions: Suggestion[] = [
    { id: 1, title: 'Organiser une journée team building', description: 'Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l\'équipe.', category: 'Événements', date: new Date('2025-01-20'), status: 'acceptee', nbLikes: 10 },
    { id: 2, title: 'Améliorer le système de réservation', description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.', category: 'Technologie', date: new Date('2025-01-15'), status: 'refusee', nbLikes: 5 },
    { id: 3, title: 'Créer un système de récompenses', description: 'Mise en place d\'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.', category: 'Ressources Humaines', date: new Date('2025-01-25'), status: 'refusee', nbLikes: 2 },
    { id: 4, title: 'Moderniser l\'interface utilisateur', description: 'Refonte complète de l\'interface utilisateur pour une meilleure expérience utilisateur.', category: 'Technologie', date: new Date('2025-01-30'), status: 'en_attente', nbLikes: 7 },
    { id: 5, title: 'Formation à la sécurité informatique', description: 'Organisation d\'une formation sur les bonnes pratiques de sécurité informatique pour tous les employés.', category: 'Formation', date: new Date('2025-02-05'), status: 'acceptee', nbLikes: 12 }
  ];

  getStatusLabel(status: string): string {
    switch (status) {
      case 'acceptee': return 'Acceptée';
      case 'refusee': return 'Refusée';
      case 'en_attente': return 'En attente';
      default: return 'Inconnue';
    }
  }
}
