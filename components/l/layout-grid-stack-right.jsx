import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vt4veebcv.css';
import '../../css/j/juqo79bev.css';
import '../../css/x/x0j-zbb6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vt4veebcv"/><path class="juqo79bev"/><path class="x0j-zbb6l"/>`,
		"fallback": "pikaicons:layout-grid-stack-right",
	});
}

export default Component;
