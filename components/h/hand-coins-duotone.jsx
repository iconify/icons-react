import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/x/xe28qbbib.css';
import '../../css/n/n-2_xzbsu.css';
import '../../css/m/mten0h8_s.css';
import '../../css/t/t8u_upibo.css';
import '../../css/r/rajdm55ll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="xe28qbbib"/><path class="n-2_xzbsu"/><path class="mten0h8_s"/><path class="t8u_upibo"/><path class="rajdm55ll"/></g>`,
		"fallback": "kineticons:hand-coins-duotone",
	});
}

export default Component;
