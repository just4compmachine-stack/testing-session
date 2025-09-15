import { Injectable } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

export interface MetaTags {
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  robots?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MetaService {

  constructor(
    private titleService: Title,
    private metaService: Meta
  ) {}

  updateTitle(title: string): void {
    this.titleService.setTitle(title);
  }

  updateMetaTags(tags: MetaTags): void {
    // Standard meta tags
    if (tags.description) {
      this.metaService.updateTag({ name: 'description', content: tags.description });
    }
    
    if (tags.keywords) {
      this.metaService.updateTag({ name: 'keywords', content: tags.keywords });
    }
    
    if (tags.author) {
      this.metaService.updateTag({ name: 'author', content: tags.author });
    }
    
    if (tags.robots) {
      this.metaService.updateTag({ name: 'robots', content: tags.robots });
    }

    // Open Graph tags
    if (tags.ogTitle) {
      this.metaService.updateTag({ property: 'og:title', content: tags.ogTitle });
    }
    
    if (tags.ogDescription) {
      this.metaService.updateTag({ property: 'og:description', content: tags.ogDescription });
    }
    
    if (tags.ogImage) {
      this.metaService.updateTag({ property: 'og:image', content: tags.ogImage });
    }
    
    if (tags.ogUrl) {
      this.metaService.updateTag({ property: 'og:url', content: tags.ogUrl });
    }

    // Twitter Card tags
    if (tags.twitterCard) {
      this.metaService.updateTag({ name: 'twitter:card', content: tags.twitterCard });
    }
    
    if (tags.twitterTitle) {
      this.metaService.updateTag({ name: 'twitter:title', content: tags.twitterTitle });
    }
    
    if (tags.twitterDescription) {
      this.metaService.updateTag({ name: 'twitter:description', content: tags.twitterDescription });
    }
    
    if (tags.twitterImage) {
      this.metaService.updateTag({ name: 'twitter:image', content: tags.twitterImage });
    }
  }

  removeMetaTag(name: string): void {
    this.metaService.removeTag(`name="${name}"`);
  }

  removePropertyTag(property: string): void {
    this.metaService.removeTag(`property="${property}"`);
  }
}