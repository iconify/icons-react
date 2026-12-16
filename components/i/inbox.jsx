import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yf_o04bvv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yf_o04bvv"/>`,
		"fallback": "meteor-icons:inbox",
	});
}

export default Component;
