import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pzqqy7bej.css';
import '../../css/y/yq5x6qbln.css';
import '../../css/x/xojt5ugil.css';
import '../../css/m/mgd9bhlko.css';
import '../../css/r/robeabb2l.css';
import '../../css/v/v7eea6b4u.css';
import '../../css/d/dwv29b55e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pzqqy7bej"/><path class="yq5x6qbln"/><path class="xojt5ugil"/><path class="mgd9bhlko"/><path class="robeabb2l"/><path class="v7eea6b4u"/><path class="dwv29b55e"/></g>`,
		"fallback": "fmicon:google-drive-bold",
	});
}

export default Component;
