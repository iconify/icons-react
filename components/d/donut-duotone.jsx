import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qguouz1ab.css';
import '../../css/l/l7tz4wtzp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qguouz1ab"/><path class="qguouz1ab"/><path class="l7tz4wtzp"/></g>`,
		"fallback": "kineticons:donut-duotone",
	});
}

export default Component;
