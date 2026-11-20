const examples = {
  plan: '<p class="small-label">Ukeplan · eksempel</p><h3>En uke med litt mer oversikt.</h3><div class="week-example"><div><span>Man</span><strong>23</strong><p>Fiskekaker<br><small>med potetmos</small></p></div><div class="selected"><span>Tir</span><strong>24</strong><p>Pasta<br><small>med tomatsaus</small></p><span class="week-event">Fotball 17:30</span></div><div><span>Ons</span><strong>25</strong><p>Tacosuppe<br><small>med tilbehør</small></p></div></div><p class="preview-bottom">Hvem gjør hva, og hva blir det til middag? Se det på samme sted.</p>',
  recipes: '<p class="small-label">Oppskrifter · eksempel</p><h3>Favorittene, samlet.</h3><div class="recipe-sample"><div class="meal-art" aria-hidden="true"><div class="plate"><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div><span class="small-label">Familiens oppskrifter</span><h4>Pasta med tomatsaus</h4><p>Planlagt til tirsdag</p></div></div><p class="preview-bottom">Skriv inn en oppskrift, legg til et bilde, eller få hjelp til å lese oppskriften fra et bilde. Kontroller innholdet før du lagrer.</p>',
  shopping: '<p class="small-label">Handleliste · eksempel</p><h3>Alt dere trenger til middag.</h3><ul class="shopping-sample"><li><span class="check-circle"></span>Spaghetti<small>500 g</small></li><li><span class="check-circle"></span>Hakkede tomater<small>800 g</small></li><li><span class="check-circle checked"></span><span class="done">Basilikum</span><small>1 stk</small></li></ul><p class="preview-bottom">Ingredienser fra oppskriftene og varene dere legger til selv. Samlet i familiens handleliste.</p>'
};
document.querySelectorAll('[data-feature]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-feature]').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    document.getElementById('feature-preview').innerHTML = examples[button.dataset.feature];
  });
});
