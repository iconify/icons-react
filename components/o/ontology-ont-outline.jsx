import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q9ny04b1u.css';
import '../../css/o/ohwu-ybaa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q9ny04b1u"/><path class="ohwu-ybaa"/></g>`,
		"fallback": "fmicon:ontology-ont-outline",
	});
}

export default Component;
