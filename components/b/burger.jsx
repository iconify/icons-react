import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w9th95bkn.css';
import '../../css/x/x3pk-sbue.css';
import '../../css/a/aex3b8r4e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w9th95bkn"/><path class="x3pk-sbue"/><path class="aex3b8r4e"/></g>`,
		"fallback": "kubai-line:burger",
	});
}

export default Component;
