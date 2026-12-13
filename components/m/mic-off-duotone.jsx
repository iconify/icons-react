import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/izkfuyfhm.css';
import '../../css/e/eseo0ccub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="izkfuyfhm secondary"/><path class="eseo0ccub primary"/></g>`,
		"fallback": "iconaut:mic-off-duotone",
	});
}

export default Component;
