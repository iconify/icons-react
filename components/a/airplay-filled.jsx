import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l0zc40bpz.css';
import '../../css/t/t7g1p7eke.css';
import '../../css/j/jncxi5hdb.css';
import '../../css/m/mptcd8b5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l0zc40bpz"/><path class="t7g1p7eke"/><path class="jncxi5hdb"/><path class="mptcd8b5i"/></g>`,
		"fallback": "kineticons:airplay-filled",
	});
}

export default Component;
