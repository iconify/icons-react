import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cslnf07ql.css';
import '../../css/x/xv79v9b_z.css';
import '../../css/o/o0ulyqntw.css';
import '../../css/u/u44itub1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cslnf07ql"/><path class="xv79v9b_z"/><path class="o0ulyqntw"/><path class="u44itub1t"/></g>`,
		"fallback": "biskit:gas-station",
	});
}

export default Component;
