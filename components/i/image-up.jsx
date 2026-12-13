import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/px5xiwqdn.css';
import '../../css/q/q3v4onwjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><circle class="px5xiwqdn"/><path class="q3v4onwjx"/></g>`,
		"fallback": "meteor-icons:image-up",
	});
}

export default Component;
