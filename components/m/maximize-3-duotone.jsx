import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/h/hr1frqbwc.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/t/tac6bdbdt.css';
import '../../css/z/zz6t5scek.css';
import '../../css/k/koy3y3b7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="hr1frqbwc"/></g><path class="g7faa2bnd"/><path class="tac6bdbdt"/><path class="zz6t5scek"/><path class="koy3y3b7u"/></g>`,
		"fallback": "fmicon:maximize-3-duotone",
	});
}

export default Component;
