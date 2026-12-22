import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.o6rhktbjz {
  d: path("M16.5 13.5v3.373a1 1 0 0 1-.333.745a1.25 1.25 0 1 0 1.666 0a1 1 0 0 1-.333-.745V13.5a.5.5 0 0 0-1 0m-2 2.972V13.5a2.5 2.5 0 1 1 5 0v2.972a3.25 3.25 0 1 1-5 0");
}

.qq01u7bvk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.659 2.247l5.769 5.048a1 1 0 0 1-.782 1.745l-.266-.033l-.024-.003L17.328 9h-.5l-.348.022l-.048.005l-.064.011l-.36.063l-.047.011l-.35.098l-.049.016l-.064.024l-.341.134l-.042.019l-.335.172l-.038.021l-.058.036l-.296.192l-.038.028l-.297.237l-.035.028l-.046.044l-.259.252l-.032.034l-.238.284l-.034.041l-.03.042l-.207.303l-.025.04l-.178.324l-.037.07l-.024.046l-.132.325l-.017.045l-.021.067l-.106.346l-.012.048l-.072.355l-.014.085l-.736 4.904l-.007.054l-.038.384l-.005.056l-.002.042l-.001.055v.371l.003.104l.037.364l.011.115l.02.111l.07.355l.022.088l.109.354l.033.105l.036.092l.08.192A1 1 0 0 1 11.244 22H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0");
}
</style><g class="cuyn6tgcc"><path class="qq01u7bvk"/><path class="o6rhktbjz"/></g>`,
		"fallback": "coolicons:house-thermometer-corner-bulk-sharp",
	});
}

export default Component;
