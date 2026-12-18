import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bcrbxba9z.css';
import '../../css/j/j7heknrsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bcrbxba9z"/><path class="j7heknrsl"/></g>`,
		"fallback": "biskit:magic-star",
	});
}

export default Component;
