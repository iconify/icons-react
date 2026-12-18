import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/k/k_b-n4bio.css';
import '../../css/u/u1xu1vcuf.css';
import '../../css/n/nrk73ib5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="k_b-n4bio"/><path class="u1xu1vcuf"/><path class="nrk73ib5c"/></g>`,
		"fallback": "kubai-line:file-sliders",
	});
}

export default Component;
