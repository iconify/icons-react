import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uo_8j4bww.css';
import '../../css/a/a4wpkubdp.css';
import '../../css/b/b20qd4b0c.css';
import '../../css/o/o5bhkgbjf.css';
import '../../css/p/pizivf--y.css';
import '../../css/a/a40-q4jhw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uo_8j4bww"/><path class="a4wpkubdp"/><path class="b20qd4b0c"/><path class="o5bhkgbjf"/><path class="pizivf--y"/><path class="a40-q4jhw"/></g>`,
		"fallback": "kineticons:redo-dot-duotone",
	});
}

export default Component;
