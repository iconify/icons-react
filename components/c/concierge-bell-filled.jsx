import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x29uuxblb.css';
import '../../css/q/qn62h1rce.css';
import '../../css/n/n-2tl8i7v.css';
import '../../css/l/lon40qbig.css';
import '../../css/d/d1zyr9bfc.css';
import '../../css/r/ranoiac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x29uuxblb"/><path class="qn62h1rce"/><path class="n-2tl8i7v"/><path class="lon40qbig"/><path class="d1zyr9bfc"/><path class="ranoiac5n"/></g>`,
		"fallback": "kineticons:concierge-bell-filled",
	});
}

export default Component;
