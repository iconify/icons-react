import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ll4na7bwl.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/thgewmjtq.css';
import '../../css/t/ttcty6ibk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ll4na7bwl secondary"/><g class="dt0cm9dhy primary"><path class="thgewmjtq"/><path class="ttcty6ibk"/></g>`,
		"fallback": "iconaut:mistral-duo",
	});
}

export default Component;
