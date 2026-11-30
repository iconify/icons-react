import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vdv4rbi6f.css';
import '../../css/v/vcl28wbqz.css';
import '../../css/i/ivc0p9bus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vdv4rbi6f"/><path class="vcl28wbqz"/><path class="ivc0p9bus"/></g>`,
		"fallback": "kineticons:nepali-rupee",
	});
}

export default Component;
