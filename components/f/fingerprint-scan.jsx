import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/irs3vib0b.css';
import '../../css/f/ff507t3ui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="irs3vib0b"/><path class="ff507t3ui"/></g>`,
		"fallback": "nodo:fingerprint-scan",
	});
}

export default Component;
