/**
 * Validation du numéro de téléphone français
 * Permet uniquement les chiffres et le symbole +
 * Format: +33XXXXXXXXX ou XXXXXXXXXX
 */
document.addEventListener('DOMContentLoaded', function() {
    // Liste des champs téléphone à valider
    const phoneInputs = [
        document.getElementById('phone'),        // Champ principal
        document.getElementById('infos-tel'),    // Champ point relais
        document.getElementById('domicile-tel')  // Champ domicile
    ];
    
    phoneInputs.forEach(function(phoneInput) {
        if (phoneInput) {
            // Configuration pour un masque de téléphone français
            new Cleave(phoneInput, {
                phone: true,
                phoneRegionCode: 'FR',
                prefix: '',
                numericOnly: true,
                blocks: [15],
                onValueChanged: function(e) {
                    // Remplacer toutes les lettres par des chiffres
                    let value = e.target.value.replace(/[^\d+]/g, '');
                    
                    // S'assurer que le + n'est qu'au début
                    if (value.indexOf('+') > 0) {
                        value = value.replace(/\+/g, '');
                        if (value.charAt(0) !== '+') {
                            value = '+' + value;
                        }
                    }
                    
                    // Limiter à un seul +
                    const plusCount = (value.match(/\+/g) || []).length;
                    if (plusCount > 1) {
                        value = value.replace(/\+/g, '');
                        value = '+' + value;
                    }
                    
                    // Limiter la longueur selon le format
                    if (value.startsWith('+33')) {
                        const maxLength = 12; // +33 + 9 chiffres
                        value = value.substring(0, maxLength);
                    } else if (value.startsWith('+')) {
                        const maxLength = 15; // Pour d'autres codes pays
                        value = value.substring(0, maxLength);
                    } else {
                        const maxLength = 10; // Numéro français standard sans code pays
                        value = value.substring(0, maxLength);
                    }
                    
                    // Mettre à jour la valeur si elle a changé
                    if (value !== e.target.value) {
                        e.target.value = value;
                    }
                }
            });
            
            // Validation additionnelle sur la saisie
            phoneInput.addEventListener('keypress', function(e) {
                const char = String.fromCharCode(e.which);
                const validChars = /[0-9+]/;
                
                // Autoriser uniquement les chiffres et le symbole +
                if (!validChars.test(char)) {
                    e.preventDefault();
                    return false;
                }
                
                // Autoriser + uniquement au début
                if (char === '+' && this.value.length > 0) {
                    e.preventDefault();
                    return false;
                }
                
                // Empêcher plusieurs symboles +
                if (char === '+' && this.value.includes('+')) {
                    e.preventDefault();
                    return false;
                }
            });
            
            // Validation sur le collage
            phoneInput.addEventListener('paste', function(e) {
                const clipboardData = e.clipboardData || window.clipboardData;
                const pastedText = clipboardData.getData('text');
                
                // Vérifier si le contenu collé contient uniquement des caractères valides
                if (!/^[0-9+]+$/.test(pastedText)) {
                    e.preventDefault();
                    return false;
                }
                
                // Empêcher le collage d'un + si le champ n'est pas vide
                if (pastedText.includes('+') && this.value.length > 0) {
                    e.preventDefault();
                    return false;
                }
                
                // Empêcher le collage d'un contenu avec + si le champ a déjà un +
                if (this.value.includes('+') && pastedText.includes('+')) {
                    e.preventDefault();
                    return false;
                }
            });
        }
    });
}); 