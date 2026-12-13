import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g-xyxu4ds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g-xyxu4ds primary"/>`,
		"fallback": "iconaut:deepseek-duotone",
	});
}

export default Component;
