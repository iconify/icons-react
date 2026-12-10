import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r94iic8gj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r94iic8gj"/>`,
		"fallback": "tabler:brand-grok",
	});
}

export default Component;
