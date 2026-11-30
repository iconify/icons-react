import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/njfwidacc.css';
import '../../css/q/qha8gkz3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="njfwidacc"/><path class="qha8gkz3v"/></g>`,
		"fallback": "kubai-line:mountain-snow",
	});
}

export default Component;
