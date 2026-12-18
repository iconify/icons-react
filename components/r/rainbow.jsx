import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z8pngebsc.css';
import '../../css/u/uk3fpwj9j.css';
import '../../css/f/fy-vvxk-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z8pngebsc"/><path class="uk3fpwj9j"/><path class="fy-vvxk-x"/></g>`,
		"fallback": "kubai-line:rainbow",
	});
}

export default Component;
