import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w82pd-bom.css';
import '../../css/u/uiaxlwv3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w82pd-bom"/><path class="uiaxlwv3n"/></g>`,
		"fallback": "nodo:folder-upload",
	});
}

export default Component;
