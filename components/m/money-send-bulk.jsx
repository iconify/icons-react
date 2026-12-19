import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b-jfa_l3f.css';
import '../../css/i/i2ol32bly.css';
import '../../css/b/b6xfebcrt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b-jfa_l3f"/><path class="i2ol32bly"/><path class="b6xfebcrt"/></g>`,
		"fallback": "fmicon:money-send-bulk",
	});
}

export default Component;
