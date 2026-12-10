import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/teoyjh1tg.css';
import '../../css/d/dfp-qgbpj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="teoyjh1tg"/><path class="dfp-qgbpj"/></g>`,
		"fallback": "pullo:clock-warning-duotone",
	});
}

export default Component;
