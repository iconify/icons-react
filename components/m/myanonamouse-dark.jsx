import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nu-4kv0cs.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nu-4kv0cs"/>`,
		"fallback": "selfhst:myanonamouse-dark",
	});
}

export default Component;
