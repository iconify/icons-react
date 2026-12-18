import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r26nxwdry.css';
import '../../css/h/h84r3jcge.css';
import '../../css/r/rrhxzpmqd.css';
import '../../css/t/tvockebyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r26nxwdry"/><path class="h84r3jcge"/><path class="rrhxzpmqd"/><path class="tvockebyy"/></g>`,
		"fallback": "kubai-line:component",
	});
}

export default Component;
