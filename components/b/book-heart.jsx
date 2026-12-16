import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/t/tk59wev6l.css';
import '../../css/s/sydq02bwc.css';
import '../../css/s/s9ghn6biw.css';
import '../../css/o/oykk8g3sc.css';
import '../../css/x/xiigtxk4w.css';
import '../../css/b/b4naf0b_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="tk59wev6l wm-shadow"/><path class="sydq02bwc"/><path class="s9ghn6biw"/><path class="oykk8g3sc"/><path class="wm-shine xiigtxk4w"/><path class="b4naf0b_a wm-deco"/></g>`,
		"fallback": "withicons-sticker:book-heart",
	});
}

export default Component;
