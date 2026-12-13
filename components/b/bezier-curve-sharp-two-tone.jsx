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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.lrdg159mx {
  d: path("M3 22L3 17C3 14.2386 5.2386 12 8 12M16 12C18.7614 12 21 9.7614 21 7L21 2M12 8L16 12L12 16L8 12L12 8Z");
}

.zghrm1v2z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14.7071 9.2929L16.7071 11.2929C16.8946 11.4804 17 11.7348 17 12C17 12.2652 16.8946 12.5196 16.7071 12.7071L12.7071 16.7071C12.5196 16.8946 12.2652 17 12 17C11.7348 17 11.4804 16.8946 11.2929 16.7071L7.2929 12.7071C7.1054 12.5196 7 12.2652 7 12C7 11.7348 7.1054 11.4804 7.2929 11.2929L11.2929 7.2929C11.4804 7.1054 11.7348 7 12 7C12.2652 7 12.5196 7.1054 12.7071 7.2929L14.7071 9.2929Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zghrm1v2z"/><path class="lrdg159mx"/></g>`,
		"fallback": "keyline-icons:bezier-curve-sharp-two-tone",
	});
}

export default Component;
