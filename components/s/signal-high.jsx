import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/oby7dccps.css';
import '../../css/q/qp8hgcblb.css';
import '../../css/p/p-qi8-uqz.css';
import '../../css/n/ntiwnvaje.css';
import '../../css/j/j5lk9w5wc.css';
import '../../css/f/fr7jd8b_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="oby7dccps wm-shadow"/><path class="qp8hgcblb"/><path class="p-qi8-uqz"/><path class="ntiwnvaje"/><path class="j5lk9w5wc"/><path class="fr7jd8b_l"/></g>`,
		"fallback": "withicons-retro:signal-high",
	});
}

export default Component;
