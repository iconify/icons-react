import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i_08z5brl.css';
import '../../css/g/gf8znqx8k.css';
import '../../css/s/srjde3olc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="i_08z5brl"/><path class="gf8znqx8k"/><path class="srjde3olc"/></g>`,
		"fallback": "kineticons:zodiac-capricorn",
	});
}

export default Component;
