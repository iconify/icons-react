import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t-u3ufbut.css';
import '../../css/m/menrv-ard.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t-u3ufbut"/><path class="menrv-ard"/></g>`,
		"fallback": "kubai-line:case-sensitive",
	});
}

export default Component;
