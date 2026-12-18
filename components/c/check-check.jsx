import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htudbmbsu.css';
import '../../css/p/pxa3khbfk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htudbmbsu"/><path class="pxa3khbfk"/></g>`,
		"fallback": "kubai-line:check-check",
	});
}

export default Component;
