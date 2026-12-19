import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jg5r9urjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jg5r9urjy"/>`,
		"fallback": "qingicon:stacked-left-2",
	});
}

export default Component;
