import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sq3rd5bfx.css';
import '../../css/s/s998yybcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sq3rd5bfx"/><path class="s998yybcn"/></g>`,
		"fallback": "biskit:flip-vertical",
	});
}

export default Component;
