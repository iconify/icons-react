import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ocjv5obzn.css';
import '../../css/m/m3j4gibto.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ocjv5obzn"/><path class="m3j4gibto"/></g>`,
		"fallback": "kubai-line:case-lower",
	});
}

export default Component;
