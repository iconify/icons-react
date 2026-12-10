import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qnjpt22pw.css';
import '../../css/n/nuu1m4b8s.css';
import '../../css/r/rh1_y0bjr.css';
import '../../css/w/wpygmdbwr.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qnjpt22pw"/><path class="nuu1m4b8s"/><path class="rh1_y0bjr"/><path class="wpygmdbwr"/>`,
		"fallback": "selfhst:trivy-light",
	});
}

export default Component;
