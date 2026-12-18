import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tk70r5bkl.css';
import '../../css/z/zs6wdklmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tk70r5bkl"/><path class="zs6wdklmc"/></g>`,
		"fallback": "kubai-line:venus",
	});
}

export default Component;
