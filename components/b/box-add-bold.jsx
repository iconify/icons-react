import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xeoj6hw6u.css';
import '../../css/b/bill61big.css';
import '../../css/s/ssuomdbnv.css';
import '../../css/g/gcvmejbpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xeoj6hw6u"/><path class="bill61big"/><path class="ssuomdbnv"/><path class="gcvmejbpe"/></g>`,
		"fallback": "fmicon:box-add-bold",
	});
}

export default Component;
