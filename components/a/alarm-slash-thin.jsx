import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j0rd0hz_f.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j0rd0hz_f"/>`,
		"fallback": "pullo:alarm-slash-thin",
	});
}

export default Component;
