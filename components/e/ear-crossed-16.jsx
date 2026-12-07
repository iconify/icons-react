import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ru1sz1pwr.css';
import '../../css/o/oz2lvh4je.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ru1sz1pwr"/><path class="oz2lvh4je"/>`,
		"fallback": "qlementine-icons:ear-crossed-16",
	});
}

export default Component;
