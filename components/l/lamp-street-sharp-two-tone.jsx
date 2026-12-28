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
		"content": `<style>.g2-klpcop {
  d: path("M5 22L5 7.4C5 4.4177 7.4177 2 10.4 2C13.1075 2 16 2.6668 16 5M1 22L9 22M16 5L21 11L11 11ZM9 11L23 11M11.6 11L13 18L19 18L20.4 11M16 18L16 21.4");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zhpteabfv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.7682 10.3598L16.7682 4.3598C16.5782 4.1318 16.2968 4 16 4C15.7032 4 15.4218 4.1318 15.2318 4.3598L10.2318 10.3598C9.9834 10.6579 9.9298 11.0728 10.0944 11.4242C10.2264 11.706 10.4797 11.9063 10.7751 11.9744L12.0194 18.1961C12.1129 18.6635 12.5233 19 13 19L19 19C19.4767 19 19.8871 18.6635 19.9806 18.1961L21.2249 11.9744C21.5203 11.9063 21.7736 11.706 21.9056 11.4242C22.0702 11.0728 22.0166 10.6579 21.7682 10.3598Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zhpteabfv"/><path class="g2-klpcop"/></g>`,
		"fallback": "keyline-icons:lamp-street-sharp-two-tone",
	});
}

export default Component;
