import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/ztv8hqbni.css';
import '../../css/j/jmwv2obxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ztv8hqbni"/><path class="jmwv2obxo"/></g>`,
		"fallback": "fmicon:filter-bold",
	});
}

export default Component;
