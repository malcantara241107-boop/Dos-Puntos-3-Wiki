/* ==========================================================================
   REGISTRO CENTRAL DE PASES DE SECRETOS (seasonpasses-registry.js)
   ========================================================================== */

window.WIKI_SECRET_PASSES = [
    typeof SEASON_PASS_1_DATA !== 'undefined' ? SEASON_PASS_1_DATA : null
    // En el futuro solo agregas: typeof SEASON_PASS_2_DATA !== 'undefined' ? SEASON_PASS_2_DATA : null
].filter(Boolean);

window.getSecretPassById = function (passId) {
    return window.WIKI_SECRET_PASSES.find(pass => pass.id === passId) || null;
};