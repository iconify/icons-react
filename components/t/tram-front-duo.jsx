import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zv0rk9bcn.css';
import '../../css/q/qcwauib5h.css';
import '../../css/m/mparuzbuq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wm-k zv0rk9bcn"/><path class="qcwauib5h wm-k"/><path class="mparuzbuq wm-k"/></g>`,
		"fallback": "withicons:tram-front-duo",
	});
}

export default Component;
