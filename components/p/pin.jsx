import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jt_thrbns.css';
import '../../css/i/i4c5-obfk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jt_thrbns"/><path class="i4c5-obfk"/></g>`,
		"fallback": "kubai-line:pin",
	});
}

export default Component;
