import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lsbs7gblm.css';
import '../../css/g/gqgjv8b1s.css';
import '../../css/x/xgbe5ycle.css';
import '../../css/t/t8s-emv0j.css';
import '../../css/j/jglvt9brw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lsbs7gblm"/><path class="gqgjv8b1s"/><path class="xgbe5ycle"/><path class="t8s-emv0j"/><path class="jglvt9brw"/></g>`,
		"fallback": "fmicon:message-favorite-outline",
	});
}

export default Component;
