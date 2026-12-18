import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u5pmivbgj.css';
import '../../css/n/n9nc2efke.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="u5pmivbgj"/><path class="n9nc2efke"/></g>`,
		"fallback": "nodo:radiation",
	});
}

export default Component;
