import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nt8yfdcup.css';
import '../../css/t/ta9i2vbpb.css';
import '../../css/e/ej77kibhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nt8yfdcup"/><path class="ta9i2vbpb"/><path class="ej77kibhc"/></g>`,
		"fallback": "nodo:slipper",
	});
}

export default Component;
