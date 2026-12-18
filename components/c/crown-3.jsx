import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/c/c70m1-2ny.css';
import '../../css/p/p5n0-zbub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="c70m1-2ny"/><path class="p5n0-zbub"/></g>`,
		"fallback": "biskit:crown-3",
	});
}

export default Component;
