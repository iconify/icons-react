import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r8vf-tajr.css';
import '../../css/g/g9tl8abyn.css';
import '../../css/p/pp1biabsj.css';
import '../../css/g/gfn6nnmqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r8vf-tajr"/><path class="g9tl8abyn"/><path class="pp1biabsj"/><path class="gfn6nnmqt"/></g>`,
		"fallback": "fmicon:box-time-bulk",
	});
}

export default Component;
