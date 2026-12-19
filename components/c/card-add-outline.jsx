import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vbh6a6byw.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';
import '../../css/h/h5aji5brw.css';
import '../../css/x/xng6bltei.css';
import '../../css/m/mx4t8y9nj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vbh6a6byw"/><path class="y8koknbkr"/><path class="is8r5ibtx"/><path class="h5aji5brw"/><path class="xng6bltei"/><path class="mx4t8y9nj"/></g>`,
		"fallback": "fmicon:card-add-outline",
	});
}

export default Component;
