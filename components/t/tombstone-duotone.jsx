import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/ki7a-8bla.css';
import '../../css/a/am5b7lb1c.css';
import '../../css/q/q_w5jbcdp.css';
import '../../css/o/oqfv9rb9x.css';
import '../../css/i/ikiprn9sq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ki7a-8bla"/><path class="am5b7lb1c"/><path class="q_w5jbcdp"/><path class="oqfv9rb9x"/><path class="ikiprn9sq"/></g>`,
		"fallback": "kineticons:tombstone-duotone",
	});
}

export default Component;
