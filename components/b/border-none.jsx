import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zl6o0db0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zl6o0db0f"/>`,
		"fallback": "qingicon:border-none",
	});
}

export default Component;
