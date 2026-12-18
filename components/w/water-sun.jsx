import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cyfjeacof.css';
import '../../css/o/o36co80fk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cyfjeacof"/><path class="o36co80fk"/></g>`,
		"fallback": "biskit:water-sun",
	});
}

export default Component;
