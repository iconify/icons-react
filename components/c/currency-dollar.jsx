import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rlpahv1ms.css';
import '../../css/x/x1f4lc3zb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rlpahv1ms"/><path class="x1f4lc3zb"/></g>`,
		"fallback": "kubai-line:currency-dollar",
	});
}

export default Component;
