import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dqopt0bzb.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dqopt0bzb"/>`,
		"fallback": "pinhead:sign-with-justified-text-on-post-with-base-plate",
	});
}

export default Component;
