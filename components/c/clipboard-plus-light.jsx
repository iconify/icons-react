import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b5nzflehn.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b5nzflehn"/>`,
		"fallback": "pullo:clipboard-plus-light",
	});
}

export default Component;
