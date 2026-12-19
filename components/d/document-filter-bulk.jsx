import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yjqu142mg.css';
import '../../css/l/l8k0cb2ba.css';
import '../../css/r/rhggk_4fl.css';
import '../../css/t/tp79opjlk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yjqu142mg"/><path class="l8k0cb2ba"/><path class="rhggk_4fl"/><path class="tp79opjlk"/></g>`,
		"fallback": "fmicon:document-filter-bulk",
	});
}

export default Component;
