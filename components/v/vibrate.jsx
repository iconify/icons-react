import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o8es4acng.css';
import '../../css/a/an-gm5b8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="o8es4acng"/><line x1="10.75" x2="13.25" y1="17.25" y2="17.25"/><path class="an-gm5b8o"/></g>`,
		"fallback": "nodo:vibrate",
	});
}

export default Component;
