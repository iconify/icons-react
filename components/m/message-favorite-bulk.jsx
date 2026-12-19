import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gusl42k-i.css';
import '../../css/p/pxenw0bkq.css';
import '../../css/g/gqgjv8b1s.css';
import '../../css/x/xgbe5ycle.css';
import '../../css/t/t8s-emv0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gusl42k-i"/><path class="pxenw0bkq"/><path class="gqgjv8b1s"/><path class="xgbe5ycle"/><path class="t8s-emv0j"/></g>`,
		"fallback": "fmicon:message-favorite-bulk",
	});
}

export default Component;
