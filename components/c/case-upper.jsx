import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sf4-8pquj.css';
import '../../css/t/thenth0un.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sf4-8pquj"/><path class="thenth0un"/></g>`,
		"fallback": "kubai-line:case-upper",
	});
}

export default Component;
