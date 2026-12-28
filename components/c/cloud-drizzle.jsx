import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qv5zkbc2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qv5zkbc2u"/>`,
		"fallback": "vadivam:cloud-drizzle",
	});
}

export default Component;
