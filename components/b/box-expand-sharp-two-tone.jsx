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

.jj8kfxb2q {
  d: path("M3.1331 10.4031L2 6.5L5.9031 5.3669M18.0969 5.3669L22 6.5L20.8669 10.4031M14.8738 19.1262L12 22L9.1262 19.1262M2 6.5L12 12L22 6.5M12 12L12 22");
}

.m6o8rpyta {
  stroke-opacity: 0.4;
  d: path("M9.1262 4.8738L12 2L14.8738 4.8738M20.8669 13.5969L22 17.5L18.0969 18.6331M5.9031 18.6331L2 17.5L3.1331 13.5969M12 2L12 7.8M22 17.5L15.6801 14.0241M2 17.5L8.3199 14.0241");
}
</style><g class="gp_8x1bzb"><path class="m6o8rpyta"/><path class="jj8kfxb2q"/></g>`,
		"fallback": "keyline-icons:box-expand-sharp-two-tone",
	});
}

export default Component;
