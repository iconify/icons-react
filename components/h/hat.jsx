import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yln30lb-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yln30lb-h"/>`,
		"fallback": "qingicon:hat",
	});
}

export default Component;
