import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rit15jh4l.css';
import '../../css/t/t_9oy06sn.css';
import '../../css/v/v3g6xoxym.css';
import '../../css/q/qu_xg1bkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rit15jh4l"/><rect class="t_9oy06sn"/><circle class="v3g6xoxym"/><circle class="qu_xg1bkk"/></g>`,
		"fallback": "nodo:music-player",
	});
}

export default Component;
