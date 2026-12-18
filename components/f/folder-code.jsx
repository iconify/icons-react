import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c6_atlbbz.css';
import '../../css/n/nw56-acae.css';
import '../../css/g/gagz94j-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c6_atlbbz"/><path class="nw56-acae"/><path class="gagz94j-c"/></g>`,
		"fallback": "kubai-line:folder-code",
	});
}

export default Component;
