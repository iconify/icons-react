import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ijy3s8pjv.css';
import '../../css/s/sfckllbwf.css';
import '../../css/s/sfge0_byh.css';
import '../../css/v/vacu0bbtx.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ijy3s8pjv"/><path class="sfckllbwf"/><path class="sfge0_byh"/><path class="vacu0bbtx"/>`,
		"fallback": "selfhst:bitgauge",
	});
}

export default Component;
