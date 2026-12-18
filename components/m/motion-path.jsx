import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w65t7vpsn.css';
import '../../css/d/d8_v1ebkw.css';
import '../../css/j/jsup6pb0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="w65t7vpsn"/><path class="d8_v1ebkw"/><circle class="jsup6pb0r"/></g>`,
		"fallback": "nodo:motion-path",
	});
}

export default Component;
