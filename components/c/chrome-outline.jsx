import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/b/bqdp-xbib.css';
import '../../css/x/xw63nnbpl.css';
import '../../css/v/vsg4-wbqu.css';
import '../../css/f/fhnlkfb8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="bqdp-xbib"/><path class="xw63nnbpl"/><path class="vsg4-wbqu"/><path class="fhnlkfb8a"/></g>`,
		"fallback": "fmicon:chrome-outline",
	});
}

export default Component;
