import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t9gnu4cam.css';
import '../../css/d/d2fx0vbxc.css';
import '../../css/w/wysydiimt.css';
import '../../css/v/vhjch7bzo.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t9gnu4cam"/><path class="d2fx0vbxc"/><path class="wysydiimt"/><path class="vhjch7bzo"/></g>`,
		"fallback": "kubai-duotone:gallery-view",
	});
}

export default Component;
