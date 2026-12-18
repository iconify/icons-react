import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/uo-pu3bxc.css';
import '../../css/h/hlj6qwb5t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="uo-pu3bxc"/><path class="hlj6qwb5t"/></g>`,
		"fallback": "biskit:tooth",
	});
}

export default Component;
