import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pv1ti709p.css';
import '../../css/a/a4aix8b_e.css';
import '../../css/p/p3poopb-f.css';
import '../../css/h/hxngk6b1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pv1ti709p"/><path class="a4aix8b_e"/><path class="p3poopb-f"/><path class="hxngk6b1m"/></g>`,
		"fallback": "lucide-extended:calendar-rss-duotone",
	});
}

export default Component;
