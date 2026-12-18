import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w2cd8ebnw.css';
import '../../css/s/sd7fsdbuo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w2cd8ebnw"/><path class="sd7fsdbuo"/></g>`,
		"fallback": "biskit:arrow-up",
	});
}

export default Component;
