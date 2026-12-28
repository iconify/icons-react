import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n6giloudl.css';
import '../../css/w/wi_ss3b5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n6giloudl"/><path class="wi_ss3b5y"/></g>`,
		"fallback": "kubai-line:layout-header",
	});
}

export default Component;
