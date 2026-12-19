import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nz84u-b6z.css';
import '../../css/t/td-k264fx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nz84u-b6z"/><path class="nz84u-b6z"/><path class="td-k264fx"/></g>`,
		"fallback": "fmicon:folder-cloud-bold",
	});
}

export default Component;
