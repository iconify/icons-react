import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/b/beq9vw2oc.css';
import '../../css/c/cgesgwbmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="beq9vw2oc"/><path class="cgesgwbmn wm-s"/></g>`,
		"fallback": "withicons:clock-plus-solid",
	});
}

export default Component;
