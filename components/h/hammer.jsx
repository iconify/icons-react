import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f-1jv6bad.css';
import '../../css/y/yx_fibcnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f-1jv6bad"/><path class="yx_fibcnp"/></g>`,
		"fallback": "kubai-line:hammer",
	});
}

export default Component;
