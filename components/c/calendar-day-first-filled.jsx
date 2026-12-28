import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xsi6tvlto.css';
import '../../css/k/kp-k2nivq.css';
import '../../css/g/gjba8cbzj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xsi6tvlto"/><path clip-rule="evenodd" class="kp-k2nivq"/><path class="gjba8cbzj"/>`,
		"fallback": "lucide-extended:calendar-day-first-filled",
	});
}

export default Component;
