import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z-s3k9c6n.css';
import '../../css/q/qx4h_3fhf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary z-s3k9c6n"/><path class="primary qx4h_3fhf"/></g>`,
		"fallback": "iconaut:outlet-type-d-duotone",
	});
}

export default Component;
