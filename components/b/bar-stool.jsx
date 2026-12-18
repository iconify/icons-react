import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c0s0g4bco.css';
import '../../css/j/jxlukvb3k.css';
import '../../css/c/c_bb2dbex.css';
import '../../css/u/u8-gi_b8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c0s0g4bco"/><path class="jxlukvb3k"/><path class="c_bb2dbex"/><path class="u8-gi_b8l"/></g>`,
		"fallback": "biskit:bar-stool",
	});
}

export default Component;
