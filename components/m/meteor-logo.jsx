import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kw1-d7bpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kw1-d7bpg"/>`,
		"fallback": "kineticons:meteor-logo",
	});
}

export default Component;
