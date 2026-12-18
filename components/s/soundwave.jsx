import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jvfu_d8_b.css';
import '../../css/b/b9lyobc7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jvfu_d8_b"/><path class="b9lyobc7i"/></g>`,
		"fallback": "biskit:soundwave",
	});
}

export default Component;
