import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mqm0neb3m.css';
import '../../css/o/owt_8fbjb.css';
import '../../css/m/mttb9m7hg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mqm0neb3m"/><path class="owt_8fbjb"/><path class="mttb9m7hg"/></g>`,
		"fallback": "nodo:torus",
	});
}

export default Component;
