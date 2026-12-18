import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a8o3g4bqj.css';
import '../../css/g/ghl0q8bcv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a8o3g4bqj"/><path class="ghl0q8bcv"/></g>`,
		"fallback": "nodo:www",
	});
}

export default Component;
