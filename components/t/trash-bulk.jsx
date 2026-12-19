import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v2uqkzbek.css';
import '../../css/x/xgf3cp9_f.css';
import '../../css/d/dh-845bhm.css';
import '../../css/h/hu467ubxd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v2uqkzbek"/><path class="xgf3cp9_f"/><path clip-rule="evenodd" class="dh-845bhm"/><path clip-rule="evenodd" class="hu467ubxd"/></g>`,
		"fallback": "fmicon:trash-bulk",
	});
}

export default Component;
