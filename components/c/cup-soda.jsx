import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bvdwyuzzv.css';
import '../../css/n/nvwlt2b4h.css';
import '../../css/t/t31g4bcnc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bvdwyuzzv"/><path class="nvwlt2b4h"/><path class="t31g4bcnc"/></g>`,
		"fallback": "kubai-line:cup-soda",
	});
}

export default Component;
