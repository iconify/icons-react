import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/ocyopzbed.css';
import '../../css/z/z4qo5f2lv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ocyopzbed"/><path class="z4qo5f2lv"/></g>`,
		"fallback": "matita:zap-off",
	});
}

export default Component;
