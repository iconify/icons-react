import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bl36skb4o.css';
import '../../css/m/moq-b_bnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bl36skb4o"/><path class="moq-b_bnr"/></g>`,
		"fallback": "biskit:trend-down",
	});
}

export default Component;
