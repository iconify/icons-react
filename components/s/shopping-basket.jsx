import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ywgui47ag.css';
import '../../css/x/x1asa64gl.css';
import '../../css/z/z3_lxbmgf.css';
import '../../css/p/pcgudacnb.css';
import '../../css/r/repe552-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ywgui47ag"/><path class="x1asa64gl"/><path class="z3_lxbmgf"/><path class="pcgudacnb"/><path class="repe552-a"/></g>`,
		"fallback": "matita:shopping-basket",
	});
}

export default Component;
