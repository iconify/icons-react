import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/tcpyunb2z.css';
import '../../css/p/pb04j2hat.css';
import '../../css/w/wogp8y5zv.css';
import '../../css/l/l2sgdz81s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="tcpyunb2z wm-shadow"/><path class="pb04j2hat wm-shadow"/><path class="wogp8y5zv"/><path class="l2sgdz81s"/></g>`,
		"fallback": "withicons-brutal:plane",
	});
}

export default Component;
