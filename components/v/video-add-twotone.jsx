import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9ccdebma.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/j4chd6zrg.css';
import '../../css/p/p2-3a0fmk.css';
import '../../css/i/i8m5rhb5x.css';
import '../../css/c/ce3vf2b8p.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/m/mykk0xvak.css';
import '../../css/u/u74t0ubuz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p9ccdebma"/><g class="n52mgrb1s"><path class="j4chd6zrg"/><path class="p2-3a0fmk"/><path class="i8m5rhb5x"/></g><path class="ce3vf2b8p"/><g class="fj-6xh4wb"><path class="mykk0xvak"/><path class="u74t0ubuz"/></g></g>`,
		"fallback": "fmicon:video-add-twotone",
	});
}

export default Component;
