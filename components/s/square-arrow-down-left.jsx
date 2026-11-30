import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q7ld8ck2z.css';
import '../../css/n/nw8ipirkz.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q7ld8ck2z"/><path class="nw8ipirkz"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:square-arrow-down-left",
	});
}

export default Component;
