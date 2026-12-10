import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tds-bbbvk.css';
import '../../css/t/tist5tbih.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tds-bbbvk"/><path class="tist5tbih"/>`,
		"fallback": "selfhst:bitgauge-dark",
	});
}

export default Component;
