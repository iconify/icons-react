import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/su1nv752y.css';
import '../../css/h/hmdo6kbhy.css';
import '../../css/e/eos9t2b9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="su1nv752y"/><circle class="hmdo6kbhy"/><path class="eos9t2b9s"/></g>`,
		"fallback": "nodo:rabbit",
	});
}

export default Component;
