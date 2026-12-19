import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/k/kwsgp163g.css';
import '../../css/z/zq543t24i.css';
import '../../css/d/djypufbfr.css';
import '../../css/w/wom0t4mad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="kwsgp163g"/><path class="zq543t24i"/><path class="djypufbfr"/><path class="wom0t4mad"/></g>`,
		"fallback": "fmicon:quote-down-square-outline",
	});
}

export default Component;
