import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w-864fc1l.css';
import '../../css/x/xt4g6dshg.css';
import '../../css/t/tf61l_dni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w-864fc1l"/><path class="xt4g6dshg"/><path class="tf61l_dni"/></g>`,
		"fallback": "kubai-line:trowel",
	});
}

export default Component;
