import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kd7xrmlrf.css';
import '../../css/o/ocks9_boq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kd7xrmlrf"/><path class="ocks9_boq"/></g>`,
		"fallback": "lucide:calendar-rss",
	});
}

export default Component;
