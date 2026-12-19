import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lve9hubbw.css';
import '../../css/m/mdqwtzkix.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/t/tzlq30b-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lve9hubbw"/><path class="mdqwtzkix"/><path class="p5yhjj79m"/><path class="tzlq30b-j"/></g>`,
		"fallback": "fmicon:textalign-justifycenter-bulk",
	});
}

export default Component;
