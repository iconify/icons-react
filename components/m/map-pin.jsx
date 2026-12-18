import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wo_jk5bhw.css';
import '../../css/j/j_4d4gf5e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wo_jk5bhw"/><path class="j_4d4gf5e"/></g>`,
		"fallback": "kubai-line:map-pin",
	});
}

export default Component;
