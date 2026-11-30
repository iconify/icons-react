import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/p/pm-zlbbha.css';
import '../../css/w/we55pq8yr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="pm-zlbbha"/><path class="we55pq8yr"/></g>`,
		"fallback": "kineticons:square-exclamation-point-duotone",
	});
}

export default Component;
