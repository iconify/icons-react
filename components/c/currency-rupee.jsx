import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xrnd0yn8a.css';
import '../../css/i/i-5bunbvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xrnd0yn8a"/><path class="i-5bunbvz"/></g>`,
		"fallback": "kubai-line:currency-rupee",
	});
}

export default Component;
