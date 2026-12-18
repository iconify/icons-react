import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hbcjzqbyf.css';
import '../../css/u/u5w1th0db.css';
import '../../css/p/p6fmyxbzp.css';
import '../../css/v/vnxlet0zz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="hbcjzqbyf"/><path class="u5w1th0db"/><path class="p6fmyxbzp"/><path class="vnxlet0zz"/></g>`,
		"fallback": "biskit:message-programming",
	});
}

export default Component;
