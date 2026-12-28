import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/si_g8ptjq.css';
import '../../css/o/od9n9-b4y.css';
import '../../css/j/j1q-sebha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="si_g8ptjq"/><path class="od9n9-b4y"/><path class="j1q-sebha"/></g>`,
		"fallback": "kubai-line:save",
	});
}

export default Component;
