import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sf4-8pquj.css';
import '../../css/v/vh1ikx1ml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sf4-8pquj"/><path class="vh1ikx1ml"/></g>`,
		"fallback": "kubai-line:letters",
	});
}

export default Component;
