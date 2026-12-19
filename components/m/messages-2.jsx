import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h09j3j1ip.css';
import '../../css/s/sqxxueb5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h09j3j1ip"/><path class="sqxxueb5v"/></g>`,
		"fallback": "fmicon:messages-2",
	});
}

export default Component;
