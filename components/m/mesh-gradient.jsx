import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/j/jtq-0-bgy.css';
import '../../css/h/hqecb7trl.css';
import '../../css/p/peiq2hfxm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><path class="jtq-0-bgy"/><path class="hqecb7trl"/><circle class="peiq2hfxm"/></g>`,
		"fallback": "nodo:mesh-gradient",
	});
}

export default Component;
