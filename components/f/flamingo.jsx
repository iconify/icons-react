import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jt9c6ob3r.css';
import '../../css/l/lizsncr_n.css';
import '../../css/n/n1yv5nlxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jt9c6ob3r"/><circle class="lizsncr_n"/><line x1="15" x2="15" y1="15" y2="21"/><path class="n1yv5nlxt"/></g>`,
		"fallback": "nodo:flamingo",
	});
}

export default Component;
