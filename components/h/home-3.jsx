import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hbmekgakb.css';
import '../../css/x/x968vpb-v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hbmekgakb"/><path class="x968vpb-v"/></g>`,
		"fallback": "fmicon:home-3",
	});
}

export default Component;
