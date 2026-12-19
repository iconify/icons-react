import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/um0ss8bdk.css';
import '../../css/q/qoap6gb7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="um0ss8bdk"/><path class="qoap6gb7w"/></g>`,
		"fallback": "fmicon:forward-bulk",
	});
}

export default Component;
