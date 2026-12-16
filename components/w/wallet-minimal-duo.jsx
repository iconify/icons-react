import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yxgw6d1_c.css';
import '../../css/s/sfryzzoev.css';
import '../../css/s/sqh3c50mp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yxgw6d1_c"/><path class="sfryzzoev wm-a"/><path class="sqh3c50mp"/></g>`,
		"fallback": "withicons:wallet-minimal-duo",
	});
}

export default Component;
