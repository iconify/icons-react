import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gakqteb7r.css';
import '../../css/v/vslz5yb3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gakqteb7r"/><path class="vslz5yb3q"/><path class="gakqteb7r"/></g>`,
		"fallback": "kineticons:usb-c-port-duotone",
	});
}

export default Component;
