import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rs57nt0ie.css';
import '../../css/f/fye5qnbra.css';
import '../../css/n/ne-d4ey9v.css';
import '../../css/e/enf2mpbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rs57nt0ie"/><path class="fye5qnbra"/><path class="ne-d4ey9v"/><path class="enf2mpbay"/></g>`,
		"fallback": "kubai-line:mailbox",
	});
}

export default Component;
