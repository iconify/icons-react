import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dvfw94__g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dvfw94__g"/>`,
		"fallback": "matita:type-outline",
	});
}

export default Component;
