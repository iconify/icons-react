import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bdlzf8c0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bdlzf8c0z"/>`,
		"fallback": "vadivam:stroke-line-cap-round",
	});
}

export default Component;
