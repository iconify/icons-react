import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/heqxh-cau.css';
import '../../css/p/p13cykl6u.css';
import '../../css/x/xjlc4izoh.css';
import '../../css/z/z72b9rn3k.css';
import '../../css/j/jp0jrebmg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="heqxh-cau"/><path class="p13cykl6u"/><path class="xjlc4izoh"/><path class="z72b9rn3k"/><path class="jp0jrebmg"/></g>`,
		"fallback": "biskit:glasses",
	});
}

export default Component;
