import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/p/p1y900bpy.css';
import '../../css/w/wsx-phbvg.css';
import '../../css/z/zrc_zih3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sul8xtbfm"/><path class="p1y900bpy"/><path class="wsx-phbvg"/><path class="zrc_zih3j"/></g>`,
		"fallback": "biskit:code-square",
	});
}

export default Component;
