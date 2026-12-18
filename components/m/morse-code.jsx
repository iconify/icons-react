import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/elaq3w93m.css';
import '../../css/u/u2-ej509e.css';
import '../../css/n/nzhrrbbjk.css';
import '../../css/z/zgdpvv51s.css';
import '../../css/d/dmzu3ubtm.css';
import '../../css/x/xob_m18td.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="elaq3w93m"/><circle class="u2-ej509e"/><circle class="nzhrrbbjk"/><line x1="3.25" x2="6.75" y1="12" y2="12"/><line x1="10.25" x2="13.75" y1="12" y2="12"/><line x1="17.25" x2="20.75" y1="12" y2="12"/><circle class="zgdpvv51s"/><circle class="dmzu3ubtm"/><circle class="xob_m18td"/></g>`,
		"fallback": "nodo:morse-code",
	});
}

export default Component;
