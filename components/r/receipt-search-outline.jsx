import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qlnfc2bel.css';
import '../../css/k/kdlqg094d.css';
import '../../css/u/u3uj1rahn.css';
import '../../css/x/xlsmkfbjl.css';
import '../../css/y/ylp01-7yc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qlnfc2bel"/><path class="kdlqg094d"/><path class="u3uj1rahn"/><path class="xlsmkfbjl"/><path class="ylp01-7yc"/></g>`,
		"fallback": "fmicon:receipt-search-outline",
	});
}

export default Component;
