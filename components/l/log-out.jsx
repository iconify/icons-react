import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cnt_ynb8p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cnt_ynb8p"/>`,
		"fallback": "meteor-icons:log-out",
	});
}

export default Component;
