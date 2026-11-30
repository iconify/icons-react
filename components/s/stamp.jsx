import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kztw_db4s.css';
import '../../css/w/wkz0_kbdi.css';
import '../../css/u/utnxqcmrm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kztw_db4s"/><path class="wkz0_kbdi"/><path class="utnxqcmrm"/></g>`,
		"fallback": "kubai-line:stamp",
	});
}

export default Component;
