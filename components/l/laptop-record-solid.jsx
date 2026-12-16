import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dqfp2qbml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dqfp2qbml"/>`,
		"fallback": "iconaut:laptop-record-solid",
	});
}

export default Component;
