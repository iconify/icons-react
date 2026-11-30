import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w2vzh75bd.css';
import '../../css/f/f233v53sd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w2vzh75bd"/><path class="f233v53sd"/></g>`,
		"fallback": "kubai-line:sort",
	});
}

export default Component;
