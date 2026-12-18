import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tihtm2b9f.css';
import '../../css/z/z84t954fi.css';
import '../../css/v/v0wzpebzt.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tihtm2b9f"/><path class="z84t954fi"/><line x1="9.5" x2="12.5" y1="9.5" y2="9.5"/><path class="v0wzpebzt"/><path class="am7e-zb7u"/></g>`,
		"fallback": "nodo:piggy-bank-clock",
	});
}

export default Component;
