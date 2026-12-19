import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vyfji4bej.css';
import '../../css/t/tt20ulbro.css';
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
		"content": `<g class="hntgybcog"><path class="vyfji4bej"/><path class="tt20ulbro"/><path class="dw_hnerfh"/><path class="d46hxbn5o"/></g>`,
		"fallback": "fmicon:notification-favorite-broken",
	});
}

export default Component;
