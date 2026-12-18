import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy28wzbkg.css';
import '../../css/i/ieirl6b0o.css';
import '../../css/h/hx0l-b09t.css';
import '../../css/q/qs2cyybdr.css';
import '../../css/e/ed4fy9bll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gy28wzbkg"/><rect class="ieirl6b0o"/><rect class="hx0l-b09t"/><circle class="qs2cyybdr"/><circle class="ed4fy9bll"/></g>`,
		"fallback": "nodo:clock-digital",
	});
}

export default Component;
