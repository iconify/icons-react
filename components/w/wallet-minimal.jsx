import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sqh3c50mp.css';
import '../../css/s/sfryzzoev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sqh3c50mp"/><path class="sfryzzoev wm-a"/></g>`,
		"fallback": "withicons:wallet-minimal",
	});
}

export default Component;
