import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ubdrwub7n.css';
import '../../css/b/brwow5e2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ubdrwub7n"/><path class="brwow5e2u"/></g>`,
		"fallback": "kubai-line:toilet",
	});
}

export default Component;
