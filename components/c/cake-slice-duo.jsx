import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e_snsdbkl.css';
import '../../css/q/qtz8knbbd.css';
import '../../css/w/w9xrz5bdh.css';
import '../../css/j/jpwbj7bkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e_snsdbkl"/><path class="qtz8knbbd wm-a"/><path class="w9xrz5bdh wm-a"/><path class="jpwbj7bkq"/></g>`,
		"fallback": "withicons:cake-slice-duo",
	});
}

export default Component;
