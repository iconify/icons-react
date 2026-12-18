import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/a/ahqonmpyy.css';
import '../../css/l/l1osi1bmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ahqonmpyy"/><path class="l1osi1bmi"/></g>`,
		"fallback": "biskit:copy-check",
	});
}

export default Component;
