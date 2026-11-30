import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uvtx-5bgy.css';
import '../../css/a/a_6axljrk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uvtx-5bgy"/><path class="a_6axljrk"/></g>`,
		"fallback": "kubai-line:repeat",
	});
}

export default Component;
