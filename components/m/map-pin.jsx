import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wo_jk5bhw.css';
import '../../css/c/c9s-dmbji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wo_jk5bhw"/><path class="c9s-dmbji"/></g>`,
		"fallback": "kubai-line:map-pin",
	});
}

export default Component;
