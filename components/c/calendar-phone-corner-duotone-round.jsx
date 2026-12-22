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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.u-izxqbqj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.829 21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v.02M4 9h16M8 3v2m8-2v2m-3 8.889c0-.491.398-.889.889-.889h.444c.752 0 1.456.528 1.778 1.333c.308.77.308 1.47 0 1.778a.943.943 0 0 0 0 1.333l.889.89a.943.943 0 0 0 1.333 0c.285-.285.765-.445 1.334-.445h.444c.491 0 .889.796.889 1.778v.444a.89.89 0 0 1-.889.889A7.11 7.11 0 0 1 13 13.889");
}

.xcv6_c-2y {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 5a4 4 0 0 1 4 4v.02l-5 .016v.001C14.857 9.02 14.714 9 14.57 9h-.906A4.887 4.887 0 0 0 9 13.945c0 1.074.159 2.143.472 3.171a11 11 0 0 0 1.362 2.903a1 1 0 0 1 .166.551V21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Zm-1.667 8c.815.002 1.486.605 1.778 1.333c.191.478.415 1.362 0 1.778a.943.943 0 0 0 0 1.333l.889.889a.943.943 0 0 0 1.333 0c.345-.344.864-.444 1.334-.444h.444c.491 0 .889.796.889 1.778v.444a.9.9 0 0 1-.26.629a.9.9 0 0 1-.629.26A7.11 7.11 0 0 1 13 13.889c0-.236.094-.462.26-.629a.9.9 0 0 1 .629-.26Z");
}
</style><g class="ft5dv1b6b"><path class="xcv6_c-2y"/><path class="u-izxqbqj"/></g>`,
		"fallback": "coolicons:calendar-phone-corner-duotone-round",
	});
}

export default Component;
