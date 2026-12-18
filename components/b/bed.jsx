import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f311fmboe.css';
import '../../css/e/ercdjbc-m.css';
import '../../css/u/upy2okwbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f311fmboe"/><path class="ercdjbc-m"/><path class="upy2okwbc"/></g>`,
		"fallback": "kubai-line:bed",
	});
}

export default Component;
