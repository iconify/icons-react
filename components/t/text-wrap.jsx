import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t0r_9sbeh.css';
import '../../css/u/uvdjpkb4l.css';
import '../../css/i/i9nut27yw.css';
import '../../css/k/k6nj2fbya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t0r_9sbeh"/><path class="uvdjpkb4l"/><path class="i9nut27yw"/><path class="k6nj2fbya"/></g>`,
		"fallback": "kineticons:text-wrap",
	});
}

export default Component;
