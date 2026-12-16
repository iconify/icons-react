import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q-i-m4b4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q-i-m4b4l"/>`,
		"fallback": "withicons:file-key-gloss",
	});
}

export default Component;
