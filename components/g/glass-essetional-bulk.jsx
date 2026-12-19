import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m9p_b59_x.css';
import '../../css/d/d997z_bqy.css';
import '../../css/b/bdbgw7gym.css';
import '../../css/w/wti88yb5t.css';
import '../../css/k/kmr2crzhs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m9p_b59_x"/><path class="d997z_bqy"/><path class="bdbgw7gym"/><path class="wti88yb5t"/><path class="kmr2crzhs"/></g>`,
		"fallback": "fmicon:glass-essetional-bulk",
	});
}

export default Component;
