import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/inph1_bfc.css';
import '../../css/x/xxnq65bxe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="inph1_bfc"/><path class="xxnq65bxe"/></g>`,
		"fallback": "kubai-line:award",
	});
}

export default Component;
