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

.o3qjyzt2y {
  fill: currentColor;
  d: path("M18 9C19.6569 9 21 10.3431 21 12C21 13.6569 19.6569 15 18 15C16.3431 15 15 13.6569 15 12C15 10.3431 16.3431 9 18 9ZM13 20C13 18.3431 14.3431 17 16 17L20 17C21.6569 17 23 18.3431 23 20C23 20.5523 22.5523 21 22 21L14 21C13.4477 21 13 20.5523 13 20Z");
  stroke: none;
}

.vc091cbbs {
  stroke-opacity: 0.4;
  d: path("M10 20L5 20C3.3431 20 2 18.6569 2 17L2 7C2 5.3431 3.3431 4 5 4L19 4C20.6569 4 22 5.3431 22 7L22 7");
}

.zdh3cz20g {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6.3477 8.24C6.8679 7.93 7.5628 7.9 8.1445 8.29L11.8965 10.85C12.7005 11.39 12.7003 12.61 11.8965 13.15L8.1445 15.71C7.5994 16.08 6.9024 16.05 6.3955 15.79C5.919 15.5 5.5407 14.89 5.502 14.29L5.5 9.77C5.5004 9.12 5.8361 8.55 6.3477 8.24Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="vc091cbbs"/><path class="zdh3cz20g"/><path class="o3qjyzt2y"/></g>`,
		"fallback": "keyline-icons:video-user-duotone",
	});
}

export default Component;
