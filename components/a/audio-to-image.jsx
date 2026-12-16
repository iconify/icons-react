import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qo7oyccei.css';
import '../../css/n/ngdzi-z-s.css';
import '../../css/q/qp04yw7ln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qo7oyccei"/><path class="ngdzi-z-s"/><path class="qp04yw7ln"/></g>`,
		"fallback": "iconaut:audio-to-image",
	});
}

export default Component;
