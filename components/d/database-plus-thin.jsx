import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yvx6omsue.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yvx6omsue"/>`,
		"fallback": "pullo:database-plus-thin",
	});
}

export default Component;
