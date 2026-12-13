import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qhf7gtswu.css';
import '../../css/e/etci6mbvr.css';
import '../../css/q/qk2q5zbzh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qhf7gtswu"/><path class="etci6mbvr"/><path class="qk2q5zbzh"/>`,
		"fallback": "lucide-extended:calendar-rss-filled",
	});
}

export default Component;
