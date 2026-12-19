import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4zukubrc.css';
import '../../css/t/t4zjacc9g.css';
import '../../css/w/wcfaz7lnl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t4zukubrc"/><path class="t4zjacc9g"/><path class="wcfaz7lnl"/></g>`,
		"fallback": "fmicon:tree",
	});
}

export default Component;
