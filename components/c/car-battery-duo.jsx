import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bzrobjcrv.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qp70dk9wy.css';
import '../../css/h/hrioxdb5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bzrobjcrv secondary"/><g class="dt0cm9dhy primary"><path class="qp70dk9wy"/><path class="hrioxdb5r"/></g>`,
		"fallback": "iconaut:car-battery-duo",
	});
}

export default Component;
