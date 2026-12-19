import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xfsya9b0a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xfsya9b0a"/>`,
		"fallback": "qingicon:message-circle-ai",
	});
}

export default Component;
