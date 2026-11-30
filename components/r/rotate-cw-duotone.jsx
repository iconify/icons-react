import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m5gj17g8y.css';
import '../../css/y/yiu6d6b6b.css';
import '../../css/x/xehqfdynx.css';
import '../../css/q/qrq72_-8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m5gj17g8y"/><path class="yiu6d6b6b"/><path class="xehqfdynx"/><path class="qrq72_-8x"/></g>`,
		"fallback": "kineticons:rotate-cw-duotone",
	});
}

export default Component;
