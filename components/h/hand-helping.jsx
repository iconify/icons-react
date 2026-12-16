import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p43h3f-fm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p43h3f-fm wm-k"/>`,
		"fallback": "withicons:hand-helping",
	});
}

export default Component;
