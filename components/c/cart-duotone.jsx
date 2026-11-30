import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d3mjpebky.css';
import '../../css/g/gyrh34b9h.css';
import '../../css/w/w47-mzbio.css';
import '../../css/m/m_yxe9b4r.css';
import '../../css/p/pz9e_6cdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d3mjpebky"/><path class="gyrh34b9h"/><path class="w47-mzbio"/><path class="m_yxe9b4r"/><path class="pz9e_6cdy"/><path class="gyrh34b9h"/><path class="w47-mzbio"/></g>`,
		"fallback": "kineticons:cart-duotone",
	});
}

export default Component;
