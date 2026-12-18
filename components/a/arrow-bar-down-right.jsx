import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c5i_l2bjn.css';
import '../../css/j/jiwcupboh.css';
import '../../css/a/a27v8jbye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c5i_l2bjn"/><path class="jiwcupboh"/><path class="a27v8jbye"/></g>`,
		"fallback": "biskit:arrow-bar-down-right",
	});
}

export default Component;
