import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sk4chvraw.css';
import '../../css/n/nz9ks3bos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sk4chvraw"/><path class="nz9ks3bos"/></g>`,
		"fallback": "fmicon:quote-down-bulk",
	});
}

export default Component;
