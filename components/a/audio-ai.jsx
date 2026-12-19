import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jvrl16_xw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jvrl16_xw"/>`,
		"fallback": "qingicon:audio-ai",
	});
}

export default Component;
