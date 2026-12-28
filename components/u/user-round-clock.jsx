import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qj3hybbdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qj3hybbdj"/>`,
		"fallback": "vadivam:user-round-clock",
	});
}

export default Component;
