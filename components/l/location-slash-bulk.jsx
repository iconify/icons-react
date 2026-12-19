import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mu8hmcbgw.css';
import '../../css/l/lr2r-y2zt.css';
import '../../css/b/bo9u0zvxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mu8hmcbgw"/><path class="lr2r-y2zt"/><path class="bo9u0zvxo"/></g>`,
		"fallback": "fmicon:location-slash-bulk",
	});
}

export default Component;
