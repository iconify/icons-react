import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c0sa_1byi.css';
import '../../css/q/qt2dneb-h.css';
import '../../css/v/vyfji4bej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c0sa_1byi"/><path class="qt2dneb-h"/><path class="vyfji4bej"/></g>`,
		"fallback": "fmicon:notification-circle-broken",
	});
}

export default Component;
