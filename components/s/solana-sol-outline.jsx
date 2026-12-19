import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aet12xdtu.css';
import '../../css/m/mmj4wwbbw.css';
import '../../css/v/v2m-5cbfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="aet12xdtu"/><path class="mmj4wwbbw"/><path class="v2m-5cbfm"/></g>`,
		"fallback": "fmicon:solana-sol-outline",
	});
}

export default Component;
