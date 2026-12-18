import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f7nb0x_zb.css';
import '../../css/s/sczn9zb6c.css';
import '../../css/w/w4e_p7dld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f7nb0x_zb"/><path class="sczn9zb6c"/><path class="w4e_p7dld"/></g>`,
		"fallback": "kubai-line:wand-sparkles",
	});
}

export default Component;
