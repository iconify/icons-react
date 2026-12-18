import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sx19cvbis.css';
import '../../css/x/x76g3fboj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sx19cvbis"/><line x1="3" x2="21" y1="21" y2="21"/><circle class="x76g3fboj"/></g>`,
		"fallback": "nodo:door",
	});
}

export default Component;
