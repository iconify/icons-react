import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sacyeac1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sacyeac1e"/>`,
		"fallback": "vadivam:user-round-search",
	});
}

export default Component;
