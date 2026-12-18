import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lu_nu4zvo.css';
import '../../css/s/sytg0ex_a.css';
import '../../css/t/tkrdq-y6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lu_nu4zvo"/><path class="sytg0ex_a"/><path class="tkrdq-y6u"/></g>`,
		"fallback": "kubai-line:switch-camera",
	});
}

export default Component;
