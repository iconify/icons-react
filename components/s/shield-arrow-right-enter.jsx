import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/owjxqip8s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="owjxqip8s"/>`,
		"fallback": "vadivam:shield-arrow-right-enter",
	});
}

export default Component;
