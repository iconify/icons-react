import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rpkm-rtxd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="14.5" x2="14.5" y1="10" y2="3"/><path class="rpkm-rtxd"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:upload-off",
	});
}

export default Component;
