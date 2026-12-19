import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lve9hubbw.css';
import '../../css/i/i3b2rcg4v.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/e/e13af0b9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lve9hubbw"/><path class="i3b2rcg4v"/><path class="p5yhjj79m"/><path class="e13af0b9p"/></g>`,
		"fallback": "fmicon:textalign-left-outline",
	});
}

export default Component;
