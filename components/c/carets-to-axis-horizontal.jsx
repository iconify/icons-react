import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bsy4q_7jk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bsy4q_7jk"/>`,
		"fallback": "vadivam:carets-to-axis-horizontal",
	});
}

export default Component;
