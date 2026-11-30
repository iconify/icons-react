import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ebe-8rb1i.css';
import '../../css/n/nqtsrq14r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ebe-8rb1i"/><path class="nqtsrq14r"/></g>`,
		"fallback": "kubai-line:inhaler",
	});
}

export default Component;
