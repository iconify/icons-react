import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xxuwh5b6a.css';
import '../../css/o/oe-v6jb4s.css';
import '../../css/h/hbm0lub6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xxuwh5b6a"/><path class="oe-v6jb4s"/><path class="hbm0lub6a"/></g>`,
		"fallback": "kubai-line:target",
	});
}

export default Component;
