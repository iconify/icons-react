import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nri2a4bln.css';
import '../../css/t/ts6po0kms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nri2a4bln"/><path class="ts6po0kms"/></g>`,
		"fallback": "fmicon:repeat-bold",
	});
}

export default Component;
