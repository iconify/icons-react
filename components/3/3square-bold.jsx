import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cz384eisa.css';
import '../../css/q/q9a3rccrv.css';
import '../../css/x/xkqulkbud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cz384eisa"/><path class="q9a3rccrv"/><path class="xkqulkbud"/></g>`,
		"fallback": "fmicon:3square-bold",
	});
}

export default Component;
