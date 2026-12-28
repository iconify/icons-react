import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yb2p259nn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yb2p259nn"/>`,
		"fallback": "vadivam:plug",
	});
}

export default Component;
