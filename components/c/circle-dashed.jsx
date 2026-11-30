import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rhlne65cf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rhlne65cf"/>`,
		"fallback": "kubai-line:circle-dashed",
	});
}

export default Component;
