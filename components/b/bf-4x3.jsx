import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wx93awbad.css';
import '../../css/j/j9cq07bii.css';
import '../../css/d/dfqtc1n2r.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wx93awbad"/><path class="j9cq07bii"/><path class="dfqtc1n2r"/>`,
		"fallback": "flag:bf-4x3",
	});
}

export default Component;
