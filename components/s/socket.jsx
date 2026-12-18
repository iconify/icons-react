import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zy1k05bum.css';
import '../../css/d/do9qnkb5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zy1k05bum"/><path class="do9qnkb5p"/></g>`,
		"fallback": "biskit:socket",
	});
}

export default Component;
