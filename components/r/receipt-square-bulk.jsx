import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mt7toubku.css';
import '../../css/c/crk_gxa3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mt7toubku"/><path class="crk_gxa3y"/></g>`,
		"fallback": "fmicon:receipt-square-bulk",
	});
}

export default Component;
