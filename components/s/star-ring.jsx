import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a0gu4kena.css';
import '../../css/a/a4j_gcb4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a0gu4kena"/><path class="a4j_gcb4p"/></g>`,
		"fallback": "biskit:star-ring",
	});
}

export default Component;
