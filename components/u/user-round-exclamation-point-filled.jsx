import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nkfk4cbel.css';
import '../../css/q/qjxkv_33r.css';
import '../../css/c/czfs7wbhe.css';
import '../../css/q/q7qz40b5j.css';
import '../../css/o/op-4jwb8v.css';
import '../../css/d/dh7p_9x1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nkfk4cbel"/><path class="qjxkv_33r"/><path class="czfs7wbhe"/><path class="q7qz40b5j"/><path class="op-4jwb8v"/><path class="dh7p_9x1d"/></g>`,
		"fallback": "kineticons:user-round-exclamation-point-filled",
	});
}

export default Component;
