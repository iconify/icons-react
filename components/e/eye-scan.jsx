import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c2cn0qbai.css';
import '../../css/f/f2_i8ib2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c2cn0qbai"/><path class="f2_i8ib2z"/></g>`,
		"fallback": "biskit:eye-scan",
	});
}

export default Component;
