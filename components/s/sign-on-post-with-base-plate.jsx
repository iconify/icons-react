import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qklhygwwc.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qklhygwwc"/>`,
		"fallback": "pinhead:sign-on-post-with-base-plate",
	});
}

export default Component;
