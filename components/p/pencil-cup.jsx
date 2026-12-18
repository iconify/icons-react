import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nm3h_yycv.css';
import '../../css/u/ue9q_m2iw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nm3h_yycv"/><path class="ue9q_m2iw"/></g>`,
		"fallback": "kubai-line:pencil-cup",
	});
}

export default Component;
