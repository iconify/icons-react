import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uytmsvuun.css';
import '../../css/i/i8ledyb7r.css';
import '../../css/s/sbaoe9b7f.css';
import '../../css/w/wl-qrsz8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="uytmsvuun"/><line x1="12" x2="12" y1="7" y2="9"/><path class="i8ledyb7r"/><line x1="12" x2="12" y1="15.5" y2="17"/><rect class="sbaoe9b7f"/><path class="wl-qrsz8v"/></g>`,
		"fallback": "nodo:flowchart",
	});
}

export default Component;
