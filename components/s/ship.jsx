import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cy0kgj1io.css';
import '../../css/e/e9cdnyaox.css';
import '../../css/i/i0brn0fwr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="cy0kgj1io"/><path class="e9cdnyaox"/><path class="i0brn0fwr"/></g>`,
		"fallback": "kubai-line:ship",
	});
}

export default Component;
