import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zwudxib8s.css';
import '../../css/a/a9lnqudxh.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path clip-rule="evenodd" class="zwudxib8s"/><path class="a9lnqudxh"/></g>`,
		"fallback": "codicon:debug-breakpoint-conditional-unverified",
	});
}

export default Component;
