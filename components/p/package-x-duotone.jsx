import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hj47mxb5j.css';
import '../../css/q/qswgoe75v.css';
import '../../css/l/ltw0lve4p.css';
import '../../css/n/n97hr410y.css';
import '../../css/z/zk3wesshb.css';
import '../../css/s/s5cfbccbg.css';
import '../../css/m/mmdc0tboe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hj47mxb5j"/><path class="qswgoe75v"/><path class="ltw0lve4p"/><path class="n97hr410y"/><path class="zk3wesshb"/><path class="s5cfbccbg"/><path class="mmdc0tboe"/></g>`,
		"fallback": "kineticons:package-x-duotone",
	});
}

export default Component;
