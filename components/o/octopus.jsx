import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_pzm8u1g.css';
import '../../css/h/h3v3urbru.css';
import '../../css/o/op3qa83om.css';
import '../../css/e/e3i9vqbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l_pzm8u1g"/><path class="h3v3urbru"/><circle class="op3qa83om"/><circle class="e3i9vqbgq"/></g>`,
		"fallback": "nodo:octopus",
	});
}

export default Component;
