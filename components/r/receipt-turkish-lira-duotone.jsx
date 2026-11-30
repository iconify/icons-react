import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kgj-2cc9w.css';
import '../../css/h/hpq9hoiip.css';
import '../../css/z/zo8iznb3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kgj-2cc9w"/><path class="hpq9hoiip"/><path class="zo8iznb3n"/><path class="kgj-2cc9w"/></g>`,
		"fallback": "kineticons:receipt-turkish-lira-duotone",
	});
}

export default Component;
