import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ne93fxbed.css';
import '../../css/n/nzs71tmxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ne93fxbed"/><path class="nzs71tmxr"/>`,
		"fallback": "pikaicons:tag-duo-stroke",
	});
}

export default Component;
