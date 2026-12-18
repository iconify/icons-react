import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lo4e9vahq.css';
import '../../css/w/wyue656zg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lo4e9vahq"/><path class="wyue656zg"/></g>`,
		"fallback": "kubai-line:camera",
	});
}

export default Component;
