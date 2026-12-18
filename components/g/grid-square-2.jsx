import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2pqn5bcc.css';
import '../../css/y/y7h_9h9tl.css';
import '../../css/w/wr2i5sbpr.css';
import '../../css/b/bbsp6hbpy.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f2pqn5bcc"/><path class="y7h_9h9tl"/><path class="wr2i5sbpr"/><path class="bbsp6hbpy"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:grid-square-2",
	});
}

export default Component;
