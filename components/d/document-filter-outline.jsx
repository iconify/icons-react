import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jgwyzgjog.css';
import '../../css/y/y4tp-5bvb.css';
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
		"content": `<g class="cuyn6tgcc"><path class="jgwyzgjog"/><path class="y4tp-5bvb"/><path class="rhggk_4fl"/><path class="tp79opjlk"/></g>`,
		"fallback": "fmicon:document-filter-outline",
	});
}

export default Component;
