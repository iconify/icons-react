import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q_ebvvbyc.css';
import '../../css/d/d79a7rn_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q_ebvvbyc"/><path class="d79a7rn_w"/></g>`,
		"fallback": "biskit:text-strikethrough",
	});
}

export default Component;
