import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/l/lywhrp4mm.css';
import '../../css/l/l4mtfcl2y.css';
import '../../css/q/q48grmpge.css';
import '../../css/z/z26ou3bsi.css';
import '../../css/l/ldxt0bbrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="lywhrp4mm"/><path class="l4mtfcl2y"/><path class="q48grmpge"/><path class="z26ou3bsi"/><path class="ldxt0bbrv"/></g>`,
		"fallback": "kubai-line:calendar-week",
	});
}

export default Component;
