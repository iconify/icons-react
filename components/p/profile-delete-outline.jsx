import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nxrnc-6zt.css';
import '../../css/y/ytwtchbnm.css';
import '../../css/e/ejy1v41ja.css';
import '../../css/n/ntcv6zbjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nxrnc-6zt"/><path class="ytwtchbnm"/><path class="ejy1v41ja"/><path class="ntcv6zbjk"/></g>`,
		"fallback": "fmicon:profile-delete-outline",
	});
}

export default Component;
