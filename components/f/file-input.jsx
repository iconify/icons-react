import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vpc6-xbpu.css';
import '../../css/z/z2cxa088n.css';
import '../../css/g/gl3oy8tbp.css';
import '../../css/y/y3zds5ink.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vpc6-xbpu"/><path class="z2cxa088n"/><path class="gl3oy8tbp"/><path class="y3zds5ink"/></g>`,
		"fallback": "matita:file-input",
	});
}

export default Component;
