import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/t7lvvnbav.css';
import '../../css/k/kkk5zsb_b.css';
import '../../css/s/sy7ir0ctu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="t7lvvnbav"/><path class="kkk5zsb_b"/><path class="sy7ir0ctu"/></g>`,
		"fallback": "biskit:book",
	});
}

export default Component;
