import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qpf4dy7jy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qpf4dy7jy"/>`,
		"fallback": "vadivam:align-start-horizontal",
	});
}

export default Component;
