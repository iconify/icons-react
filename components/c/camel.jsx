import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f1kw_rbnv.css';
import '../../css/p/p-0mhjbbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f1kw_rbnv"/><line x1="10.75" x2="10.75" y1="14" y2="21"/><line x1="17.25" x2="17.25" y1="14" y2="21"/><path class="p-0mhjbbi"/></g>`,
		"fallback": "nodo:camel",
	});
}

export default Component;
