import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/w9ek_bcpv.css';
import '../../css/t/ty8dyqz9f.css';
import '../../css/q/q_0bt8tms.css';
import '../../css/m/mdrijj-6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="w9ek_bcpv"/><path class="ty8dyqz9f"/><path class="q_0bt8tms"/><path class="mdrijj-6h"/></g>`,
		"fallback": "matita:stamp",
	});
}

export default Component;
