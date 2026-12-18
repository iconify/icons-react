import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/doszr6bdr.css';
import '../../css/i/iejumf4qc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="doszr6bdr"/><path class="iejumf4qc"/></g>`,
		"fallback": "biskit:folder-minus",
	});
}

export default Component;
