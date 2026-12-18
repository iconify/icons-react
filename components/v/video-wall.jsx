import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j21w-nh2p.css';
import '../../css/u/u735es5um.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="j21w-nh2p"/><path class="u735es5um"/></g>`,
		"fallback": "nodo:video-wall",
	});
}

export default Component;
