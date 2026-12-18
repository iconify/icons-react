import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rzewxbr-v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rzewxbr-v"/>`,
		"fallback": "biskit:ai-sparkle-2",
	});
}

export default Component;
