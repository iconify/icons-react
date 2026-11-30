import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pthilxbgs.css';
import '../../css/i/ie4s8frle.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pthilxbgs"/><path class="ie4s8frle"/></g>`,
		"fallback": "kubai-line:import",
	});
}

export default Component;
