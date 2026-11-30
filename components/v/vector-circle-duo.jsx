import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n44_4bc9l.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qdjgp8b_j.css';
import '../../css/w/wsglxoj6d.css';
import '../../css/s/suu7nmvzb.css';
import '../../css/c/cyc80sbdq.css';
import '../../css/b/bb2_yei5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n44_4bc9l secondary"/><g class="dt0cm9dhy primary"><path class="qdjgp8b_j"/><path class="wsglxoj6d"/><path class="suu7nmvzb"/><path class="cyc80sbdq"/><path class="bb2_yei5v"/></g>`,
		"fallback": "iconaut:vector-circle-duo",
	});
}

export default Component;
