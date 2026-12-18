import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qotzanklg.css';
import '../../css/n/npdou0bjw.css';
import '../../css/e/e3qu8bc2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qotzanklg"/><path class="npdou0bjw"/><path class="e3qu8bc2e"/></g>`,
		"fallback": "kubai-line:medal",
	});
}

export default Component;
