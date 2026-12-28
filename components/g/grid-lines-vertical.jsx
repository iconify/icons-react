import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nsq7olb3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nsq7olb3i"/>`,
		"fallback": "vadivam:grid-lines-vertical",
	});
}

export default Component;
