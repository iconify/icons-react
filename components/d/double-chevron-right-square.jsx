import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/b/bgt_8zbuq.css';
import '../../css/e/e90ae0zsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fowo-6w1j"/><path class="bgt_8zbuq"/><path class="e90ae0zsy"/></g>`,
		"fallback": "biskit:double-chevron-right-square",
	});
}

export default Component;
