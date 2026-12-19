import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/crk_gxa3y.css';
import '../../css/z/zcqmsbv4z.css';
import '../../css/o/oizwtubdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="crk_gxa3y"/><path class="zcqmsbv4z"/><path class="oizwtubdg"/></g>`,
		"fallback": "fmicon:quote-up-square-bulk",
	});
}

export default Component;
