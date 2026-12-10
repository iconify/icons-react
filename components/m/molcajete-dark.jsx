import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xufhq90hv.css';
import '../../css/q/qas88v6zl.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xufhq90hv"/><path class="qas88v6zl"/>`,
		"fallback": "selfhst:molcajete-dark",
	});
}

export default Component;
