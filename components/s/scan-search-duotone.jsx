import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/f/f2j4vdbep.css';
import '../../css/h/h4ur6gb8c.css';
import '../../css/p/p0rrbmbkl.css';
import '../../css/s/sekj3oble.css';
import '../../css/l/l7tz4wtzp.css';
import '../../css/u/u0_5i1bgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="f2j4vdbep"/><path class="h4ur6gb8c"/><path class="p0rrbmbkl"/><path class="sekj3oble"/><path class="l7tz4wtzp"/><path class="u0_5i1bgj"/></g>`,
		"fallback": "kineticons:scan-search-duotone",
	});
}

export default Component;
