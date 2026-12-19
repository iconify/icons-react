import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ag-1enbvw.css';
import '../../css/e/e8b2f9bpb.css';
import '../../css/d/dacwj8tvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ag-1enbvw"/><path class="e8b2f9bpb"/><path class="dacwj8tvb"/></g>`,
		"fallback": "fmicon:check-bold",
	});
}

export default Component;
