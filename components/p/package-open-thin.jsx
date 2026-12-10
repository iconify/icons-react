import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b7xqqrb5v.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b7xqqrb5v"/>`,
		"fallback": "pullo:package-open-thin",
	});
}

export default Component;
