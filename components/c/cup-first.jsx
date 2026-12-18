import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y863xzlux.css';
import '../../css/i/i1zpfp07e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y863xzlux"/><path class="i1zpfp07e"/></g>`,
		"fallback": "biskit:cup-first",
	});
}

export default Component;
