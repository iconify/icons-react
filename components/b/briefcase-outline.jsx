import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bvh53lqgl.css';
import '../../css/a/aa0h738xe.css';
import '../../css/p/pgelg97ai.css';
import '../../css/p/pnsxo9b2b.css';
import '../../css/l/lqlml-elh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bvh53lqgl"/><path class="aa0h738xe"/><path class="pgelg97ai"/><path class="pnsxo9b2b"/><path class="lqlml-elh"/></g>`,
		"fallback": "fmicon:briefcase-outline",
	});
}

export default Component;
