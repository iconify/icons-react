import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/m/mi1gi_bal.css';
import '../../css/n/nl9934biv.css';
import '../../css/y/y09-suyil.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="mi1gi_bal"/><path class="nl9934biv"/><path class="y09-suyil"/></g>`,
		"fallback": "fmicon:more-circle-outline",
	});
}

export default Component;
