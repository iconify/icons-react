import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xc-pvggcc.css';
import '../../css/v/v368m6b0m.css';
import '../../css/e/e5c2rzbti.css';
import '../../css/f/f21j5xjam.css';
import '../../css/c/cfsql4baj.css';
import '../../css/c/ccvjmnihu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xc-pvggcc"/><path class="v368m6b0m"/><path class="e5c2rzbti"/><path class="f21j5xjam"/><path class="cfsql4baj"/><path class="ccvjmnihu"/></g>`,
		"fallback": "kubai-line:chart-line-dots",
	});
}

export default Component;
