import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddvgu8bvv.css';
import '../../css/r/rulxzqbnv.css';
import '../../css/v/vzn_bxm7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ddvgu8bvv"><path class="rulxzqbnv"/><path class="vzn_bxm7g"/></g>`,
		"fallback": "biskit:hearts",
	});
}

export default Component;
