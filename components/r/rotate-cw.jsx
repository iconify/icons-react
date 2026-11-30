import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nco_l_byx.css';
import '../../css/s/svsu-decb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nco_l_byx"/><path class="svsu-decb"/></g>`,
		"fallback": "kubai-line:rotate-cw",
	});
}

export default Component;
