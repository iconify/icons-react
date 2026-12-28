import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/emwxknbtj.css';
import '../../css/w/w_qox3qko.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="emwxknbtj"/><path class="w_qox3qko"/></g>`,
		"fallback": "kubai-line:wireless-charger",
	});
}

export default Component;
