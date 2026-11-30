import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bzvgpacve.css';
import '../../css/r/r3t9rsb-v.css';
import '../../css/e/e1rz-obic.css';
import '../../css/t/t_tca-bfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bzvgpacve"/><path class="r3t9rsb-v"/><path class="e1rz-obic"/><path class="t_tca-bfg"/></g>`,
		"fallback": "kineticons:nfc",
	});
}

export default Component;
