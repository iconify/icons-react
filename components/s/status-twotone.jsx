import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cfiluxden.css';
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
		"content": `<g class="j7fmnlb4r"><path class="cfiluxden"/><path class="ia8yb7adm"/><path class="o8mkbg58d"/></g>`,
		"fallback": "fmicon:status-twotone",
	});
}

export default Component;
