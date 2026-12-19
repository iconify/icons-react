import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p581xac3a.css';
import '../../css/t/txdod8b4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p581xac3a"/><path class="txdod8b4t"/></g>`,
		"fallback": "fmicon:sagittarius-bulk",
	});
}

export default Component;
