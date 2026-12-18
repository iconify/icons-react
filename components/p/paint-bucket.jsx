import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rsih25b7b.css';
import '../../css/w/wsu8fhb1q.css';
import '../../css/i/ilvur9k7y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rsih25b7b"/><path class="wsu8fhb1q"/><path class="ilvur9k7y"/></g>`,
		"fallback": "kubai-line:paint-bucket",
	});
}

export default Component;
