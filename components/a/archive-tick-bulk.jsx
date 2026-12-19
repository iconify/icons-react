import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t71jcryys.css';
import '../../css/j/jnfc2_c2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t71jcryys"/><path class="jnfc2_c2j"/></g>`,
		"fallback": "fmicon:archive-tick-bulk",
	});
}

export default Component;
