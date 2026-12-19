import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s0jt3dihx.css';
import '../../css/p/pdvs1rbzx.css';
import '../../css/p/pln8xqbmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s0jt3dihx"/><path class="pdvs1rbzx"/><path class="pln8xqbmn"/></g>`,
		"fallback": "fmicon:ethereum-classic-etc-outline",
	});
}

export default Component;
