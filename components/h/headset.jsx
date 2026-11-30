import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uyobeybtb.css';
import '../../css/i/i9mtti5-e.css';
import '../../css/n/nqiyidbsj.css';
import '../../css/g/grin9rz7m.css';
import '../../css/u/uc16oktab.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="uyobeybtb"/><path class="i9mtti5-e"/><path class="nqiyidbsj"/><path class="grin9rz7m"/><path class="uc16oktab"/></g>`,
		"fallback": "kubai-line:headset",
	});
}

export default Component;
