import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zmaoynbpr.css';
import '../../css/a/a_4crmbbw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zmaoynbpr"/><path class="a_4crmbbw"/></g>`,
		"fallback": "kubai-line:eye-closed",
	});
}

export default Component;
