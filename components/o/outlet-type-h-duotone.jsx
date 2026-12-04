import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z-s3k9c6n.css';
import '../../css/w/wpio07b1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary z-s3k9c6n"/><path class="primary wpio07b1n"/></g>`,
		"fallback": "iconaut:outlet-type-h-duotone",
	});
}

export default Component;
