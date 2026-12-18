import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d5__n8b-q.css';
import '../../css/h/hczf3pblx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d5__n8b-q"/><path class="hczf3pblx"/></g>`,
		"fallback": "biskit:planet",
	});
}

export default Component;
