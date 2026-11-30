import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xdeg2s8jf.css';
import '../../css/t/tclec1bby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xdeg2s8jf"/><path class="tclec1bby"/></g>`,
		"fallback": "kubai-line:toilet",
	});
}

export default Component;
