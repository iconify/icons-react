import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nyc7zsboz.css';
import '../../css/e/eqz11gb0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nyc7zsboz"/><path class="eqz11gb0d"/></g>`,
		"fallback": "nodo:cpu-shield",
	});
}

export default Component;
