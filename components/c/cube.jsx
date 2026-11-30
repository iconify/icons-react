import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ug64to77a.css';
import '../../css/c/c40cswh-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ug64to77a"/><path class="c40cswh-j"/></g>`,
		"fallback": "kubai-line:cube",
	});
}

export default Component;
