import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bck48xbtl.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bck48xbtl"/>`,
		"fallback": "pinhead:briefcase-with-pen",
	});
}

export default Component;
