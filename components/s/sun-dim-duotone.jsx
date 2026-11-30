import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/c-is5pb0b.css';
import '../../css/r/r1lzprbvh.css';
import '../../css/f/fv7ts8byb.css';
import '../../css/y/y8m2fyrdd.css';
import '../../css/x/x2nefybux.css';
import '../../css/k/k9lviabth.css';
import '../../css/r/rmtsf8beb.css';
import '../../css/k/k7ue-jb4m.css';
import '../../css/k/kemgx1boj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="c-is5pb0b"/><path class="r1lzprbvh"/><path class="fv7ts8byb"/><path class="y8m2fyrdd"/><path class="x2nefybux"/><path class="k9lviabth"/><path class="rmtsf8beb"/><path class="k7ue-jb4m"/><path class="kemgx1boj"/></g>`,
		"fallback": "kineticons:sun-dim-duotone",
	});
}

export default Component;
