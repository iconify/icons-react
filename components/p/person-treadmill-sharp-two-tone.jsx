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
		"content": `<style>.anez9bc6y {
  fill: currentColor;
  d: path("M14 3C14 4.1046 13.1046 5 12 5C10.8954 5 10 4.1046 10 3C10 1.8954 10.8954 1 12 1C13.1046 1 14 1.8954 14 3Z");
  stroke: none;
}

.b7925bwtk {
  stroke-opacity: 0.4;
  d: path("M2 22L19 22L21.0104 8.1436");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zcck7rbzu {
  d: path("M4.6998 10.8753L7 8L11 8L14 10.5L16.9855 8.7087M11 8L9 12.5L13 14.5L11.2403 18.6061M7.1582 14.8681L5.5 17L2.313 18.0502");
}
</style><g class="gp_8x1bzb"><path class="b7925bwtk"/><path class="zcck7rbzu"/><path class="anez9bc6y"/></g>`,
		"fallback": "keyline-icons:person-treadmill-sharp-two-tone",
	});
}

export default Component;
