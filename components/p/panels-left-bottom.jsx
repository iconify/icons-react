import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/o/oh9s-6bwt.css';
import '../../css/p/p-5k2wbad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="oh9s-6bwt"/><path class="p-5k2wbad"/></g>`,
		"fallback": "kubai-line:panels-left-bottom",
	});
}

export default Component;
