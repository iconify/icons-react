import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lglk2_bmp.css';
import '../../css/e/eqiq0ok3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lglk2_bmp"/><path class="eqiq0ok3o"/></g>`,
		"fallback": "fmicon:discover-outline",
	});
}

export default Component;
