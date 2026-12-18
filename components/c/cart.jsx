import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/st5fz1hyq.css';
import '../../css/q/q0jc8obxd.css';
import '../../css/o/o26qfqbho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="st5fz1hyq"/><circle class="q0jc8obxd"/><circle class="o26qfqbho"/></g>`,
		"fallback": "nodo:cart",
	});
}

export default Component;
