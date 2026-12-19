import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wx8ncpb0i.css';
import '../../css/b/bvaxygb-g.css';
import '../../css/r/rbvo06b-b.css';
import '../../css/v/vqsmv9b7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wx8ncpb0i"/><path class="bvaxygb-g"/><path class="rbvo06b-b"/><path class="vqsmv9b7t"/></g>`,
		"fallback": "fmicon:slider-outline",
	});
}

export default Component;
