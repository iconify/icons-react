import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrngflb1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nrngflb1s"/>`,
		"fallback": "reicon:framer",
	});
}

export default Component;
