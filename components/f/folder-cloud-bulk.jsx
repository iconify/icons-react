import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m0edi7vbb.css';
import '../../css/n/nz84u-b6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m0edi7vbb"/><path class="nz84u-b6z"/></g>`,
		"fallback": "fmicon:folder-cloud-bulk",
	});
}

export default Component;
