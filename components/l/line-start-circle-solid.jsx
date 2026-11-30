import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vtpy43e_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vtpy43e_g"/>`,
		"fallback": "iconaut:line-start-circle-solid",
	});
}

export default Component;
