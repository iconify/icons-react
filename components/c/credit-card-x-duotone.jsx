import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yv8tc2b1j.css';
import '../../css/i/i6tgaob8g.css';
import '../../css/n/n9baun0jc.css';
import '../../css/o/ogms7d75c.css';
import '../../css/l/ltw0lve4p.css';
import '../../css/s/ssxxvubxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yv8tc2b1j"/><path class="i6tgaob8g"/><path class="n9baun0jc"/><path class="ogms7d75c"/><path class="ltw0lve4p"/><path class="ssxxvubxy"/></g>`,
		"fallback": "kineticons:credit-card-x-duotone",
	});
}

export default Component;
