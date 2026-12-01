// Customer offers from the final business project, section 4.3.
(function () {
    function isStudentTime(date) {
        const offers = window.menuCatalog.offers;
        const hour = Number(new Intl.DateTimeFormat("en-GB", {
            timeZone: offers.timeZone, hour: "2-digit", hourCycle: "h23"
        }).format(date));
        return hour >= offers.student.startHour && hour < offers.student.endHour;
    }

    function quote(items, options, date) {
        const offers = window.menuCatalog.offers;
        const standard = window.menuCatalog.products.find(function (p) { return p.id === offers.standardId; });
        const water = window.menuCatalog.products.find(function (p) { return p.id === offers.waterId; });
        const studentActive = Boolean(options && options.student) && isStudentTime(date || new Date());
        let standardCount = 0;
        let waterCount = 0;
        let subtotal = 0;
        items.forEach(function (item) {
            if (!item.product.canOrder || !Number.isSafeInteger(item.quantity) || item.quantity < 1) {
                throw new Error("Unavailable product or invalid quantity");
            }
            subtotal += item.product.price * item.quantity;
            if (item.product.id === offers.standardId) standardCount += item.quantity;
            if (item.product.id === offers.waterId) waterCount += item.quantity;
        });

        const comboSaving = standard.price + water.price - offers.combo.price;
        const duoSaving = standard.price * 2 - offers.duo.price;
        const studentSaving = studentActive ? offers.student.discount : 0;
        const maxCombos = Math.min(standardCount, waterCount);
        // For each parity the saving is linear in the combo count; endpoints suffice.
        const candidates = Array.from(new Set([maxCombos, Math.max(0, maxCombos - 1), 0, Math.min(1, maxCombos)]));
        let best = { discount: 0, applied: [] };
        candidates.forEach(function (combos) {
            const remaining = standardCount - combos;
            const pairs = duoSaving > studentSaving * 2 ? Math.floor(remaining / 2) : 0;
            const students = studentActive ? remaining - pairs * 2 : 0;
            const applied = [
                { name: offers.combo.name, quantity: combos, discount: comboSaving * combos },
                { name: offers.duo.name, quantity: pairs, discount: duoSaving * pairs },
                { name: offers.student.name, quantity: students, discount: studentSaving * students }
            ].filter(function (offer) { return offer.quantity > 0 && offer.discount > 0; });
            const discount = applied.reduce(function (sum, offer) { return sum + offer.discount; }, 0);
            if (discount > best.discount) best = { discount: discount, applied: applied };
        });
        return {
            subtotal: subtotal, discount: best.discount, total: subtotal - best.discount,
            applied: best.applied, studentActive: studentActive
        };
    }

    window.cartPricing = { quote: quote, isStudentTime: isStudentTime };
}());
