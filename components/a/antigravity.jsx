import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/akny_i7zi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="akny_i7zi"/>`,
		"fallback": "meteor-icons:antigravity",
	});
}

export default Component;
