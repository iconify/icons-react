import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aqmajtb-w.css';
import '../../css/m/minrlv4ho.css';
import '../../css/k/k01x3rcco.css';
import '../../css/b/b1bpc-bxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aqmajtb-w"/><path class="minrlv4ho"/><path class="k01x3rcco"/><path class="b1bpc-bxf"/></g>`,
		"fallback": "fmicon:ticket-expired-broken",
	});
}

export default Component;
