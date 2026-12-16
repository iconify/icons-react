import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bo6wd-bse.css';
import '../../css/l/la75y7a8d.css';
import '../../css/t/txzq0xbre.css';
import '../../css/p/pn8rj1b-f.css';
import '../../css/y/y75u7gbnh.css';
import '../../css/x/xu6k0soql.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="bo6wd-bse wm-shadow"/><path class="la75y7a8d"/><path class="txzq0xbre"/><path class="pn8rj1b-f"/><path class="y75u7gbnh"/><path class="xu6k0soql"/></g>`,
		"fallback": "withicons-retro:map-pinned",
	});
}

export default Component;
