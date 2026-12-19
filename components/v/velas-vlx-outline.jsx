import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ln6ci3bxl.css';
import '../../css/s/sndjb_n5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ln6ci3bxl"/><path class="sndjb_n5y"/></g>`,
		"fallback": "fmicon:velas-vlx-outline",
	});
}

export default Component;
