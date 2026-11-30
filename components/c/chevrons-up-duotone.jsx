import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wzsl-eb_f.css';
import '../../css/m/m_detsbop.css';
import '../../css/a/a41mdbbsk.css';
import '../../css/d/d-dykbtxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wzsl-eb_f"/><path class="m_detsbop"/><path class="a41mdbbsk"/><path class="d-dykbtxz"/></g>`,
		"fallback": "kineticons:chevrons-up-duotone",
	});
}

export default Component;
