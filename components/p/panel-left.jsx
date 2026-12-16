import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/tpr7dxbcy.css';
import '../../css/y/yxq8c7uus.css';
import '../../css/p/piv7kq-sb.css';
import '../../css/f/f3_kuk6vb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="tpr7dxbcy wm-shadow"/><path class="wm-shadow yxq8c7uus"/><path class="piv7kq-sb"/><path class="f3_kuk6vb"/></g>`,
		"fallback": "withicons-brutal:panel-left",
	});
}

export default Component;
