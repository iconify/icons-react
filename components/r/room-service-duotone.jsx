import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/l/laqqp5b-s.css';
import '../../css/m/m8hqwxbpr.css';
import '../../css/a/ahbx1u3pe.css';
import '../../css/a/a5tuk3h7e.css';
import '../../css/v/vx18d8c_y.css';
import '../../css/h/hk_b0_b-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="laqqp5b-s"/><path class="m8hqwxbpr"/><path class="ahbx1u3pe"/><path class="a5tuk3h7e"/><path class="vx18d8c_y"/><path class="hk_b0_b-x"/></g>`,
		"fallback": "kineticons:room-service-duotone",
	});
}

export default Component;
