import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ycc6adqyh.css';
import '../../css/s/siuuzia-n.css';
import '../../css/j/jzmp5df2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ycc6adqyh"/><path class="siuuzia-n"/><path class="jzmp5df2a"/></g>`,
		"fallback": "matita:badge-percent",
	});
}

export default Component;
