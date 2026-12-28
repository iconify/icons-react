import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gn6e61b-c.css';
import '../../css/k/kfu6t5n0o.css';
import '../../css/g/gjba8cbzj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gn6e61b-c"/><path clip-rule="evenodd" class="kfu6t5n0o"/><path class="gjba8cbzj"/>`,
		"fallback": "lucide-extended:calendar-day-last-filled",
	});
}

export default Component;
