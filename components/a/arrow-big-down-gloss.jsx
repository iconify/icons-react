import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xytoepbnw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xytoepbnw"/>`,
		"fallback": "withicons:arrow-big-down-gloss",
	});
}

export default Component;
