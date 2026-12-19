import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/czmhf-b8a.css';
import '../../css/u/u5agohb0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="czmhf-b8a"/><path class="u5agohb0i"/></g>`,
		"fallback": "fmicon:paperclip-2-broken",
	});
}

export default Component;
