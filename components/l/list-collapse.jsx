import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/t/tnmruxlaw.css';
import '../../css/b/b_7fodb2w.css';
import '../../css/q/q1etglbxu.css';
import '../../css/j/jtxpr2b0d.css';
import '../../css/w/wz-rhvivc.css';
import '../../css/l/lou857bws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="tnmruxlaw wm-shadow"/><path class="b_7fodb2w"/><path class="q1etglbxu"/><path class="jtxpr2b0d"/><path class="wm-shine wz-rhvivc"/><path class="lou857bws wm-deco"/></g>`,
		"fallback": "withicons-sticker:list-collapse",
	});
}

export default Component;
