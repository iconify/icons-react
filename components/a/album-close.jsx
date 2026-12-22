import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q7tqhs79f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q7tqhs79f"/>`,
		"fallback": "qingicon:album-close",
	});
}

export default Component;
