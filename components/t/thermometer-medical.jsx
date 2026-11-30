import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fmf8o1b8v.css';
import '../../css/h/hgo9s3e3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fmf8o1b8v"/><path class="hgo9s3e3v"/></g>`,
		"fallback": "kubai-line:thermometer-medical",
	});
}

export default Component;
