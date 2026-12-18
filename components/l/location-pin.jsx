import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/awk-y2mqx.css';
import '../../css/y/yukx6eb0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="awk-y2mqx"/><circle class="yukx6eb0d"/></g>`,
		"fallback": "nodo:location-pin",
	});
}

export default Component;
