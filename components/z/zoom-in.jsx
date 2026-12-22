import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tooj3i81n.css';
import '../../css/l/l_ghajbbk.css';
import '../../css/h/hb_ljq61o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><circle class="tooj3i81n"/><path class="l_ghajbbk"/><path class="hb_ljq61o"/></g>`,
		"fallback": "struq:zoom-in",
	});
}

export default Component;
