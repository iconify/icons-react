import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tvrhk_dgn.css';
import '../../css/h/h_kxqdbqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tvrhk_dgn"/><path class="h_kxqdbqt"/></g>`,
		"fallback": "kubai-line:diff",
	});
}

export default Component;
