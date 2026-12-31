import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hozo6v8jb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hozo6v8jb"/>`,
		"fallback": "cbi:outdoor-motion",
	});
}

export default Component;
