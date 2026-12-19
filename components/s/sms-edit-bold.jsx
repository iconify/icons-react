import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k2_u8bbfq.css';
import '../../css/i/ih7z2k3om.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k2_u8bbfq"/><path class="ih7z2k3om"/></g>`,
		"fallback": "fmicon:sms-edit-bold",
	});
}

export default Component;
