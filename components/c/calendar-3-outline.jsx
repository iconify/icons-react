import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/z/zujqoxqjr.css';
import '../../css/l/lgn4qkbpg.css';
import '../../css/b/blskp-uwg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="zujqoxqjr"/><path class="lgn4qkbpg"/><path class="blskp-uwg"/></g>`,
		"fallback": "fmicon:calendar-3-outline",
	});
}

export default Component;
