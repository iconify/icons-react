import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/g76iuvjdd.css';
import '../../css/w/wdfpu3b0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="g76iuvjdd"/><path class="wdfpu3b0h"/></g>`,
		"fallback": "kubai-line:exclamation-mark",
	});
}

export default Component;
