import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dyrasubcb.css';
import '../../css/h/hisa6fuzt.css';
import '../../css/e/e-8nz2y_v.css';
import '../../css/c/ce2fphd3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dyrasubcb"/><path class="hisa6fuzt"/><path class="e-8nz2y_v"/><path class="ce2fphd3c"/></g>`,
		"fallback": "fmicon:category-bulk",
	});
}

export default Component;
