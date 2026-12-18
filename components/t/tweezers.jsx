import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/acdim8b4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="acdim8b4h"/>`,
		"fallback": "kubai-line:tweezers",
	});
}

export default Component;
