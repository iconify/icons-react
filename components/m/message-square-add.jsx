import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddvgu8bvv.css';
import '../../css/f/fb09w88jl.css';
import '../../css/h/h13ixubxc.css';
import '../../css/z/zxc-nmbol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ddvgu8bvv"><path class="fb09w88jl"/><path class="h13ixubxc"/><path class="zxc-nmbol"/></g>`,
		"fallback": "biskit:message-square-add",
	});
}

export default Component;
