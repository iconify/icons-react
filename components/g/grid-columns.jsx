import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yirxaabex.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/w/wr2i5sbpr.css';
import '../../css/b/bbsp6hbpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yirxaabex"/><path class="fowo-6w1j"/><path class="wr2i5sbpr"/><path class="bbsp6hbpy"/></g>`,
		"fallback": "biskit:grid-columns",
	});
}

export default Component;
