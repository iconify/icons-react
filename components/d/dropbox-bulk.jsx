import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xf8untbbw.css';
import '../../css/w/w3m15lbef.css';
import '../../css/v/vgoerve2d.css';
import '../../css/f/fum0f7q2x.css';
import '../../css/g/g6fymmb6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xf8untbbw"/><path class="w3m15lbef"/><path class="vgoerve2d"/><path class="fum0f7q2x"/><path class="g6fymmb6f"/></g>`,
		"fallback": "fmicon:dropbox-bulk",
	});
}

export default Component;
