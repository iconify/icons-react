import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/be2y5m1lq.css';
import '../../css/a/a4mv1ibnq.css';
import '../../css/j/jhxi-trnl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="be2y5m1lq"/><circle class="a4mv1ibnq"/><rect class="jhxi-trnl"/></g>`,
		"fallback": "lucide:calendar-day-last",
	});
}

export default Component;
