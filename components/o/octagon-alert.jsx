import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qi8h5qbei.css';
import '../../css/p/psn6_sdkf.css';
import '../../css/q/qxfah_bco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qi8h5qbei"/><path class="psn6_sdkf"/><path class="qxfah_bco"/></g>`,
		"fallback": "matita:octagon-alert",
	});
}

export default Component;
