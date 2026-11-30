import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nrbt3g_xu.css';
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
		"content": `<g class="dt0cm9dhy"><path class="nrbt3g_xu"/><path class="n-2tl8i7v"/><path class="n-2tl8i7v"/><path class="lon40qbig"/><path class="d1zyr9bfc"/><path class="ranoiac5n"/></g>`,
		"fallback": "kineticons:concierge-bell-duotone",
	});
}

export default Component;
