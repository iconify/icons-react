import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/g62jhhbza.css';
import '../../css/y/yetexyu5l.css';
import '../../css/u/u4_3wqxch.css';
import '../../css/o/o5bmmua7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="g62jhhbza"/><path class="yetexyu5l"/><path class="u4_3wqxch"/><path class="o5bmmua7s"/></g>`,
		"fallback": "biskit:scales",
	});
}

export default Component;
