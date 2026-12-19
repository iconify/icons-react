import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gw4dz9bvg.css';
import '../../css/h/he-03kb8v.css';
import '../../css/p/posjw917j.css';
import '../../css/z/z1tx4vbkr.css';
import '../../css/h/h9cte7s1o.css';
import '../../css/y/ymb0usb0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gw4dz9bvg"/><path class="he-03kb8v"/><path class="posjw917j"/><path class="z1tx4vbkr"/><path class="h9cte7s1o"/><path class="ymb0usb0j"/></g>`,
		"fallback": "fmicon:share-outline",
	});
}

export default Component;
