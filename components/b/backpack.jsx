import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o8s-uvbgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o8s-uvbgs"/>`,
		"fallback": "vadivam:backpack",
	});
}

export default Component;
