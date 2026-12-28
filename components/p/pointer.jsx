import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t-5f0svar.css';
import '../../css/u/ueds_zb_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t-5f0svar"/><path class="ueds_zb_c"/></g>`,
		"fallback": "kubai-line:pointer",
	});
}

export default Component;
