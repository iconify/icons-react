import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3zfd48ua.css';
import '../../css/o/oi4l7z0so.css';
import '../../css/x/xpa8exb9b.css';
import '../../css/q/qmrfq2pcq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k3zfd48ua"/><path class="oi4l7z0so"/><path class="xpa8exb9b"/><path class="qmrfq2pcq"/></g>`,
		"fallback": "fmicon:maximize-5-broken",
	});
}

export default Component;
