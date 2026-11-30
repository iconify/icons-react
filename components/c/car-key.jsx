import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/aa86y2b3b.css';
import '../../css/w/wx4am388t.css';
import '../../css/w/wj_i7obec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="aa86y2b3b"/><path class="wx4am388t"/><path class="wj_i7obec"/></g>`,
		"fallback": "kubai-line:car-key",
	});
}

export default Component;
