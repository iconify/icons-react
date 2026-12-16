import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/q92k4ubht.css';
import '../../css/t/tlrdaebgt.css';
import '../../css/a/ambwt0pbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="q92k4ubht wm-shadow"/><path class="tlrdaebgt wm-shadow"/><path class="ambwt0pbh"/></g>`,
		"fallback": "withicons-brutal:scan-qr-code",
	});
}

export default Component;
