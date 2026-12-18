import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/roy46192b.css';
import '../../css/z/zbhj79-av.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="roy46192b"/><path class="zbhj79-av"/></g>`,
		"fallback": "nodo:shield-info",
	});
}

export default Component;
