import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/ti6wvubrh.css';
import '../../css/y/yeqy-2idq.css';
import '../../css/w/whe67bb-z.css';
import '../../css/v/vxx-__d8j.css';
import '../../css/y/y8m2fyrdd.css';
import '../../css/e/ecxxo23sq.css';
import '../../css/k/k4gyyg8ma.css';
import '../../css/d/djan6pbam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ti6wvubrh"/><path class="yeqy-2idq"/><path class="whe67bb-z"/><path class="vxx-__d8j"/><path class="y8m2fyrdd"/><path class="ecxxo23sq"/><path class="k4gyyg8ma"/><path class="djan6pbam"/></g>`,
		"fallback": "kineticons:wifi-high-duotone",
	});
}

export default Component;
