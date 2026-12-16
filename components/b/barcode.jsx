import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/o928b-q6h.css';
import '../../css/q/qmycarc7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="o928b-q6h"/><path class="qmycarc7n wm-deco"/></g>`,
		"fallback": "withicons-kawaii:barcode",
	});
}

export default Component;
