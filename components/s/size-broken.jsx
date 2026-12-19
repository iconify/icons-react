import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wj9fesabf.css';
import '../../css/v/vsezydqjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wj9fesabf"/><path class="vsezydqjd"/></g>`,
		"fallback": "fmicon:size-broken",
	});
}

export default Component;
