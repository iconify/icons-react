import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ouk9kkb5i.css';
import '../../css/k/k03x0kbwm.css';
import '../../css/t/t6pkxpb-u.css';
import '../../css/m/mxwv6ccgy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ouk9kkb5i"/><path class="k03x0kbwm"/><path class="t6pkxpb-u"/><path class="mxwv6ccgy"/>`,
		"fallback": "pikaicons:grid-dashboard-circle",
	});
}

export default Component;
