import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/p/pl1panb7q.css';
import '../../css/h/h4ur6gb8c.css';
import '../../css/b/b-pawvbeg.css';
import '../../css/p/p0rrbmbkl.css';
import '../../css/f/f2j4vdbep.css';
import '../../css/b/bgy40actr.css';
import '../../css/s/sekj3oble.css';
import '../../css/j/j2m4fabgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="pl1panb7q"/><path class="h4ur6gb8c"/><path class="b-pawvbeg"/><path class="p0rrbmbkl"/><path class="f2j4vdbep"/><path class="bgy40actr"/><path class="sekj3oble"/><path class="j2m4fabgm"/></g>`,
		"fallback": "kineticons:scan-qr-duotone",
	});
}

export default Component;
