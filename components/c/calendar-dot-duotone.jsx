import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k_xr58bwc.css';
import '../../css/p/p3poopb-f.css';
import '../../css/v/vr29_zb-u.css';
import '../../css/o/oqdy_ubyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k_xr58bwc"/><path class="p3poopb-f"/><path class="vr29_zb-u"/><path class="oqdy_ubyq"/></g>`,
		"fallback": "lucide-extended:calendar-dot-duotone",
	});
}

export default Component;
