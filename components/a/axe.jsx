import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qvsc-0bfv.css';
import '../../css/m/msdtqccta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qvsc-0bfv"/><path class="msdtqccta"/></g>`,
		"fallback": "kubai-line:axe",
	});
}

export default Component;
