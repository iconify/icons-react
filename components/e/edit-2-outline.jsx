import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xi3e4lolo.css';
import '../../css/b/bftp5ccbl.css';
import '../../css/z/zg0w87blo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xi3e4lolo"/><path class="bftp5ccbl"/><path class="zg0w87blo"/></g>`,
		"fallback": "fmicon:edit-2-outline",
	});
}

export default Component;
