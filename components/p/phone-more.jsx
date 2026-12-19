import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rfo27w2ai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rfo27w2ai"/>`,
		"fallback": "qingicon:phone-more",
	});
}

export default Component;
