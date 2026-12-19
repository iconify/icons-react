import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zmgt7q04v.css';
import '../../css/a/ao1dsyb7o.css';
import '../../css/w/wp4d3-b0y.css';
import '../../css/o/oj9luq8qk.css';
import '../../css/n/n-eev9b8d.css';
import '../../css/x/xh3ge3bul.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/s/sjhyhwaai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zmgt7q04v"/><path class="ao1dsyb7o"/><path class="wp4d3-b0y"/><path class="oj9luq8qk"/></g><path class="n-eev9b8d"/><path class="xh3ge3bul"/><path class="g7faa2bnd"/><path class="sjhyhwaai"/></g>`,
		"fallback": "fmicon:code-2-duotone",
	});
}

export default Component;
