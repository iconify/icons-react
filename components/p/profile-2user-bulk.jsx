import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m0mffgbkq.css';
import '../../css/r/ray5-95br.css';
import '../../css/x/xerjob8ee.css';
import '../../css/h/h7ee_lxar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m0mffgbkq"/><path class="ray5-95br"/><path class="xerjob8ee"/><path class="h7ee_lxar"/></g>`,
		"fallback": "fmicon:profile-2user-bulk",
	});
}

export default Component;
