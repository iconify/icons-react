import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddvgu8bvv.css';
import '../../css/f/fb09w88jl.css';
import '../../css/m/mwbenibkj.css';
import '../../css/h/hzw-tcbkc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ddvgu8bvv"><path class="fb09w88jl"/><path class="mwbenibkj"/><path class="hzw-tcbkc"/></g>`,
		"fallback": "biskit:message-square-remove",
	});
}

export default Component;
