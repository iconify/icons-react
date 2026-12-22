import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i4rlqt1hk.css';
import '../../css/o/oz0ttl3au.css';
import '../../css/y/yw_48u-va.css';
import '../../css/z/z8-xs-b4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="i4rlqt1hk"/><path class="oz0ttl3au"/><path class="yw_48u-va"/><path class="z8-xs-b4p"/></g>`,
		"fallback": "matita:server-off",
	});
}

export default Component;
