import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oo908rbjo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oo908rbjo"/>`,
		"fallback": "vadivam:stairs-arrow-down-left",
	});
}

export default Component;
