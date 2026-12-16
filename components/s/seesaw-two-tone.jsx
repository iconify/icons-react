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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r3uhfsbac {
  d: path("M2 11L22 5M12 8L16.79 16.7817C17.0435 17.2465 17.0333 17.8105 16.763 18.2657C16.4928 18.7209 16.0026 19 15.4732 19L8.5268 19C7.9974 19 7.5072 18.7209 7.237 18.2657C6.9667 17.8105 6.9565 17.2465 7.21 16.7817L12 8");
}

.skk6evbry {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17.6679 16.3028L12.8779 7.5211C12.7027 7.1999 12.3659 7 12 7C11.6341 7 11.2973 7.1999 11.1221 7.5211L6.3321 16.3029C5.9104 17.0761 5.9274 18.0188 6.3771 18.7761C6.8267 19.5336 7.6459 20 8.5268 20L15.4732 20C16.3541 20 17.1733 19.5336 17.6228 18.7763C18.0726 18.0188 18.0896 17.0761 17.6679 16.3028Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="skk6evbry"/><path class="r3uhfsbac"/></g>`,
		"fallback": "keyline-icons:seesaw-two-tone",
	});
}

export default Component;
