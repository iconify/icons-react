import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nc72ohbfs.css';
import '../../css/j/ji4wr2_aw.css';
import '../../css/p/p743rdbzl.css';
import '../../css/q/q2j-tf2gh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nc72ohbfs"/><path class="ji4wr2_aw"/><path class="p743rdbzl"/><path class="q2j-tf2gh"/></g>`,
		"fallback": "fmicon:user-edit-outline",
	});
}

export default Component;
