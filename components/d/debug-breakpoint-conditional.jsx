import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lj-5chk8k.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="lj-5chk8k"/>`,
		"fallback": "codicon:debug-breakpoint-conditional",
	});
}

export default Component;
