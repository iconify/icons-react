import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kcrcm09tn.css';
import '../../css/e/ebqck9fkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kcrcm09tn"/><path class="ebqck9fkk"/></g>`,
		"fallback": "fmicon:mask-2",
	});
}

export default Component;
