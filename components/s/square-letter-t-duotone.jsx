import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/d/dv6re0b-t.css';
import '../../css/q/qr1iqpomq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="dv6re0b-t"/><path class="qr1iqpomq"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:square-letter-t-duotone",
	});
}

export default Component;
