import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aeu5f9b5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aeu5f9b5f"/>`,
		"fallback": "thesvg:songsterr",
	});
}

export default Component;
