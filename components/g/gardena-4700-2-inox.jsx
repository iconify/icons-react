import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qza3e9mby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qza3e9mby"/>`,
		"fallback": "cbi:gardena-4700-2-inox",
	});
}

export default Component;
