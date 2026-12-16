import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/he75cp52d.css';
import '../../css/m/mc8i1r31x.css';
import '../../css/t/tc5d4wb9j.css';
import '../../css/p/pxt71xbzh.css';
import '../../css/m/mr2xth5fx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="he75cp52d wm-shadow"/><path class="mc8i1r31x"/><path class="tc5d4wb9j"/><path class="pxt71xbzh"/><path class="mr2xth5fx"/></g>`,
		"fallback": "withicons-retro:leafy-green",
	});
}

export default Component;
