import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wjdxlc6cl.css';
import '../../css/s/srrnr5zyi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wjdxlc6cl"/><circle class="srrnr5zyi"/><line x1="11.5" x2="18" y1="10.25" y2="10.25"/><line x1="11.5" x2="15.5" y1="13.75" y2="13.75"/></g>`,
		"fallback": "nodo:toast",
	});
}

export default Component;
