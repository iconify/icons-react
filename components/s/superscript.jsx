import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gsjlb6b_g.css';
import '../../css/u/unyoe4ifm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gsjlb6b_g"/><path class="unyoe4ifm"/></g>`,
		"fallback": "kubai-line:superscript",
	});
}

export default Component;
