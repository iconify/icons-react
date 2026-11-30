import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p1w4uvj5m.css';
import '../../css/g/g-kmxqb-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="p1w4uvj5m"/><path class="p1w4uvj5m"/><path class="g-kmxqb-l"/></g>`,
		"fallback": "kineticons:map-pin-duotone",
	});
}

export default Component;
