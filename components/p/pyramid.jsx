import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pvuwqso-v.css';
import '../../css/u/utxxa7uos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pvuwqso-v"/><path class="utxxa7uos"/></g>`,
		"fallback": "kubai-line:pyramid",
	});
}

export default Component;
