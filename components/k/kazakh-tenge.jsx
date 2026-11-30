import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o8adkomvn.css';
import '../../css/i/ivc0p9bus.css';
import '../../css/f/f8gsx7b5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o8adkomvn"/><path class="ivc0p9bus"/><path class="f8gsx7b5s"/></g>`,
		"fallback": "kineticons:kazakh-tenge",
	});
}

export default Component;
