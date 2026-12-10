import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dsr82-bkm.css';
import '../../css/h/hl5-1tagj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dsr82-bkm"/><path class="hl5-1tagj"/></g>`,
		"fallback": "pullo:alarm-plus-duotone",
	});
}

export default Component;
