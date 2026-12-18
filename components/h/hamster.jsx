import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t91yghb_m.css';
import '../../css/x/xoiy-8xji.css';
import '../../css/w/w2ova4qos.css';
import '../../css/q/qm4xxvbqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t91yghb_m"/><path class="xoiy-8xji"/><circle class="w2ova4qos"/><path class="qm4xxvbqu"/></g>`,
		"fallback": "nodo:hamster",
	});
}

export default Component;
