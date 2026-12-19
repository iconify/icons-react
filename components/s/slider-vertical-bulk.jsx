import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ebc5awboz.css';
import '../../css/p/pvqwkqy5w.css';
import '../../css/t/t9ihiokob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ebc5awboz"/><path class="pvqwkqy5w"/><path class="t9ihiokob"/></g>`,
		"fallback": "fmicon:slider-vertical-bulk",
	});
}

export default Component;
