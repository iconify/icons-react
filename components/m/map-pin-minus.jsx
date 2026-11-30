import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sxb-et-gp.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/q/qsu9n_98r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sxb-et-gp"/><path class="g-kmxqb-l"/><path class="qsu9n_98r"/></g>`,
		"fallback": "kineticons:map-pin-minus",
	});
}

export default Component;
