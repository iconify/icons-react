import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fkuxz4bxb.css';
import '../../css/z/zcuuuwb3b.css';
import '../../css/d/dtglbib6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fkuxz4bxb"/><path class="zcuuuwb3b"/><path class="dtglbib6d"/></g>`,
		"fallback": "fmicon:folder-cross-outline",
	});
}

export default Component;
