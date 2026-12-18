import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s6pc3jbjo.css';
import '../../css/m/mwq0_bc8m.css';
import '../../css/p/p25ix82qq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="s6pc3jbjo"/><path class="mwq0_bc8m"/><rect class="p25ix82qq"/></g>`,
		"fallback": "nodo:referee",
	});
}

export default Component;
