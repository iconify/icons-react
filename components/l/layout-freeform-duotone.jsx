import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t_v7y5b8c.css';
import '../../css/i/iq4s5slzo.css';
import '../../css/m/m6f2fgddk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t_v7y5b8c"/><path class="iq4s5slzo"/><path class="m6f2fgddk"/><path class="t_v7y5b8c"/><path class="iq4s5slzo"/><path class="m6f2fgddk"/></g>`,
		"fallback": "kineticons:layout-freeform-duotone",
	});
}

export default Component;
