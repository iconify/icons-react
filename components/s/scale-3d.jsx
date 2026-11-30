import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j3vbb84sk.css';
import '../../css/s/szfaz-bqv.css';
import '../../css/x/x25jo4bjf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j3vbb84sk"/><path class="szfaz-bqv"/><path class="x25jo4bjf"/></g>`,
		"fallback": "kubai-line:scale-3d",
	});
}

export default Component;
