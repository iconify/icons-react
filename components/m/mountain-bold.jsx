import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k8r4bbhaz.css';
import '../../css/q/qep2kg7fp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k8r4bbhaz"/><path class="qep2kg7fp"/></g>`,
		"fallback": "fmicon:mountain-bold",
	});
}

export default Component;
