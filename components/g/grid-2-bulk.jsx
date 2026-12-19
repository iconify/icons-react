import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d5pybqbcf.css';
import '../../css/p/pu_wsbbfk.css';
import '../../css/r/r8hkkpbpr.css';
import '../../css/c/cpuu75buo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d5pybqbcf"/><path class="pu_wsbbfk"/><path class="r8hkkpbpr"/><path class="cpuu75buo"/></g>`,
		"fallback": "fmicon:grid-2-bulk",
	});
}

export default Component;
