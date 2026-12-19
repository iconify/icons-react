import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nrf7p2znh.css';
import '../../css/r/ray5-95br.css';
import '../../css/l/l-rco3bxs.css';
import '../../css/h/h7ee_lxar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nrf7p2znh"/><path class="ray5-95br"/><path class="l-rco3bxs"/><path class="h7ee_lxar"/></g>`,
		"fallback": "fmicon:profile-2user-bold",
	});
}

export default Component;
