import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n-hsyyrqk.css';
import '../../css/n/nad-xkqoa.css';
import '../../css/c/cfl0euwxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n-hsyyrqk"/><path class="nad-xkqoa"/><path class="cfl0euwxn"/></g>`,
		"fallback": "kubai-line:bluetooth-connected",
	});
}

export default Component;
