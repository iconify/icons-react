import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dd-tssbeh.css';
import '../../css/u/u1wdi223a.css';
import '../../css/e/el06pdjsl.css';
import '../../css/l/lf940mbnz.css';
import '../../css/l/l37427s1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dd-tssbeh"/><path class="u1wdi223a"/><circle class="el06pdjsl"/><circle class="lf940mbnz"/><circle class="l37427s1s"/></g>`,
		"fallback": "nodo:stop-motion",
	});
}

export default Component;
