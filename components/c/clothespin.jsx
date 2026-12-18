import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_i4ygpjk.css';
import '../../css/p/p91jlbcdb.css';
import '../../css/q/qqi1gdbek.css';
import '../../css/r/rmh2yhb8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z_i4ygpjk"/><circle class="p91jlbcdb"/><path class="qqi1gdbek"/><circle class="rmh2yhb8n"/></g>`,
		"fallback": "nodo:clothespin",
	});
}

export default Component;
