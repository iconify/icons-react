import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y4kyzcctb.css';
import '../../css/f/ft2bh7lqy.css';
import '../../css/j/jo7q5jf8u.css';
import '../../css/d/dx2t7acrj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y4kyzcctb"/><path class="ft2bh7lqy"/><path class="jo7q5jf8u"/><path class="dx2t7acrj"/></g>`,
		"fallback": "biskit:emoji-disappointed",
	});
}

export default Component;
