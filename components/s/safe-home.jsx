import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pesylhb6l.css';
import '../../css/q/q1omeb0pz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="pesylhb6l"/><path class="q1omeb0pz"/></g>`,
		"fallback": "biskit:safe-home",
	});
}

export default Component;
