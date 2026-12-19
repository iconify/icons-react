import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kmo3rwyuy.css';
import '../../css/h/hoc2umb3d.css';
import '../../css/e/e5rfa2dof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kmo3rwyuy"/><path class="hoc2umb3d"/><path class="e5rfa2dof"/></g>`,
		"fallback": "fmicon:level-outline",
	});
}

export default Component;
