import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sz0kxzb4t.css';
import '../../css/w/wibkd91cj.css';
import '../../css/x/xee-89gou.css';
import '../../css/u/uyd5p2b2z.css';
import '../../css/p/p6qzyj1ym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sz0kxzb4t"/><path class="wibkd91cj"/><path class="xee-89gou"/><path class="uyd5p2b2z"/><path class="p6qzyj1ym"/></g>`,
		"fallback": "fmicon:wallet-4-twotone",
	});
}

export default Component;
