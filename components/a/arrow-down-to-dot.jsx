import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ijvcdjwpv.css';
import '../../css/q/qggbu7bmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ijvcdjwpv"/><path class="qggbu7bmi"/></g>`,
		"fallback": "kubai-line:arrow-down-to-dot",
	});
}

export default Component;
