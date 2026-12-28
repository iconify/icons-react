import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c5w7gb4fg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c5w7gb4fg"/>`,
		"fallback": "vadivam:list-video",
	});
}

export default Component;
