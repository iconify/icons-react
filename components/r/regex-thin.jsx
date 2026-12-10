import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bpg8nhuer.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bpg8nhuer"/>`,
		"fallback": "pullo:regex-thin",
	});
}

export default Component;
