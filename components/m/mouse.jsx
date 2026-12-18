import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/woyu1vbgx.css';
import '../../css/v/v4ipj5bxi.css';
import '../../css/k/kslc2ub3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="woyu1vbgx"/><path class="v4ipj5bxi"/><path class="kslc2ub3l"/></g>`,
		"fallback": "biskit:mouse",
	});
}

export default Component;
