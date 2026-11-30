import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o0ojl1b5c.css';
import '../../css/h/h4ydmgzxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o0ojl1b5c"/><path class="h4ydmgzxf"/></g>`,
		"fallback": "kubai-line:music-2",
	});
}

export default Component;
