import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qqb4oqo7s.css';
import '../../css/l/lwvlbx_qh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qqb4oqo7s"/><path class="lwvlbx_qh"/>`,
		"fallback": "lucide-extended:calendar-arrow-down-filled",
	});
}

export default Component;
