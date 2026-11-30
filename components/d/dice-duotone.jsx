import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/ro602wbks.css';
import '../../css/p/pip6o0jix.css';
import '../../css/o/oz62puhki.css';
import '../../css/d/d_ii4bcca.css';
import '../../css/m/mytpkzbuv.css';
import '../../css/b/bv45j5bnw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ro602wbks"/><path class="ro602wbks"/><path class="pip6o0jix"/><path class="oz62puhki"/><path class="d_ii4bcca"/><path class="mytpkzbuv"/><path class="bv45j5bnw"/></g>`,
		"fallback": "kineticons:dice-duotone",
	});
}

export default Component;
