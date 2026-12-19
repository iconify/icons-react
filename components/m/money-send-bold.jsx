import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/seb3vwbru.css';
import '../../css/q/qwerqrvch.css';
import '../../css/l/lj8e57b1e.css';
import '../../css/m/m9c7tmsup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="seb3vwbru"/><path class="qwerqrvch"/><path class="lj8e57b1e"/><path class="m9c7tmsup"/></g>`,
		"fallback": "fmicon:money-send-bold",
	});
}

export default Component;
