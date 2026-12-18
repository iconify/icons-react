import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x-0h52l8w.css';
import '../../css/b/bs3-vevzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x-0h52l8w"/><line x1="16.5" x2="7.5" y1="3.75" y2="20.25"/><path class="bs3-vevzd"/></g>`,
		"fallback": "nodo:fraction",
	});
}

export default Component;
