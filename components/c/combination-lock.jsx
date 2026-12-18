import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ungr4bcoz.css';
import '../../css/w/wlbh9acto.css';
import '../../css/d/d6-gr7bhn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ungr4bcoz"/><path class="wlbh9acto"/><circle class="d6-gr7bhn"/></g>`,
		"fallback": "nodo:combination-lock",
	});
}

export default Component;
