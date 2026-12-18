import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ievmjkb-z.css';
import '../../css/m/m3m_ci5yd.css';
import '../../css/l/lxqdbpbzn.css';
import '../../css/e/eytna43vg.css';
import '../../css/f/fu30scr9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ievmjkb-z"/><path class="m3m_ci5yd"/><path class="lxqdbpbzn"/><path class="eytna43vg"/><path class="fu30scr9y"/></g>`,
		"fallback": "biskit:sound",
	});
}

export default Component;
