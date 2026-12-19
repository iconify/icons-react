import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eelni2b7x.css';
import '../../css/d/dw_hnerfh.css';
import '../../css/d/d46hxbn5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eelni2b7x"/><path class="dw_hnerfh"/><path class="d46hxbn5o"/></g>`,
		"fallback": "fmicon:notification-2-broken",
	});
}

export default Component;
