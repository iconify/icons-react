import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/e/esqyhubjy.css';
import '../../css/n/no6qbsbto.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fowo-6w1j"/><path class="esqyhubjy"/><path class="no6qbsbto"/></g>`,
		"fallback": "biskit:double-chevron-down-square",
	});
}

export default Component;
