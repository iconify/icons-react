import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/c7q_ebcea.css';
import '../../css/y/yrzdm6b0h.css';
import '../../css/e/evo_kh8wf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="c7q_ebcea"/><path class="yrzdm6b0h"/><path class="evo_kh8wf"/></g>`,
		"fallback": "matita:badge-info",
	});
}

export default Component;
