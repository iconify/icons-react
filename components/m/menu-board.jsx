import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/i/il6dou0fe.css';
import '../../css/y/ys_r2ob0i.css';
import '../../css/w/wh1zgijdj.css';
import '../../css/e/e_1zk7pvq.css';
import '../../css/m/mm676vkwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="il6dou0fe"/><path class="ys_r2ob0i"/><path class="wh1zgijdj"/><path class="e_1zk7pvq"/><path class="mm676vkwc"/></g>`,
		"fallback": "biskit:menu-board",
	});
}

export default Component;
