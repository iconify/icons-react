import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/s-sifhbwe.css';
import '../../css/i/ia8yb7adm.css';
import '../../css/o/o8mkbg58d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="s-sifhbwe"/><path class="ia8yb7adm"/><path class="o8mkbg58d"/></g>`,
		"fallback": "fmicon:status-broken",
	});
}

export default Component;
