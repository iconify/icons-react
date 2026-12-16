import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/g/g2gx4p7dy.css';
import '../../css/u/u1c170bjy.css';
import '../../css/v/vi2ew5brm.css';
import '../../css/n/nfb0kprjl.css';
import '../../css/m/mt0n3ac6v.css';
import '../../css/c/cw7qzob5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="g2gx4p7dy wm-shadow"/><path class="u1c170bjy"/><path class="vi2ew5brm"/><path class="nfb0kprjl"/><path class="mt0n3ac6v wm-shine"/><path class="cw7qzob5o wm-deco"/></g>`,
		"fallback": "withicons-sticker:flask-round",
	});
}

export default Component;
