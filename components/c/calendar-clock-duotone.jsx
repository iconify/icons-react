import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/a18dgjb9p.css';
import '../../css/n/nygcshbpy.css';
import '../../css/i/iogsahb3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="a18dgjb9p"/><path class="nygcshbpy"/><path class="iogsahb3j"/></g>`,
		"fallback": "lucide-extended:calendar-clock-duotone",
	});
}

export default Component;
