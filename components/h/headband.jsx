import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g92yiccfo.css';
import '../../css/k/kc6zc2w7m.css';
import '../../css/y/yvefu23au.css';
import '../../css/s/sn2pmpogr.css';
import '../../css/i/iqkm8qbpl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="g92yiccfo"/><path class="kc6zc2w7m"/><circle class="yvefu23au"/><circle class="sn2pmpogr"/><path class="iqkm8qbpl"/></g>`,
		"fallback": "nodo:headband",
	});
}

export default Component;
