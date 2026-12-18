import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oag81-i7o.css';
import '../../css/v/vc6i12bmr.css';
import '../../css/e/ep0vsccwq.css';
import '../../css/k/ksowxyhwi.css';
import '../../css/c/c3-ohbegc.css';
import '../../css/t/t91mlswte.css';
import '../../css/i/ia1twxnoj.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oag81-i7o"/><path class="vc6i12bmr"/><path class="ep0vsccwq"/><path class="ksowxyhwi"/><path class="c3-ohbegc"/><path class="t91mlswte"/><path class="ia1twxnoj"/>`,
		"fallback": "selfhst:kloudkit-portico",
	});
}

export default Component;
