import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wfr-_wf8r.css';
import '../../css/k/k9z2c7b1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wfr-_wf8r"/><path class="k9z2c7b1h"/>`,
		"fallback": "pikaicons:phone-duo-stroke",
	});
}

export default Component;
