import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/behr7yiti.css';
import '../../css/d/dshc1pbou.css';
import '../../css/u/unj_-qflm.css';
import '../../css/v/v346qmb0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="behr7yiti wm-k"/><path class="dshc1pbou wm-k"/><path class="unj_-qflm"/><path class="v346qmb0h wm-s"/></g>`,
		"fallback": "withicons-bauhaus:banknote-arrow-up",
	});
}

export default Component;
