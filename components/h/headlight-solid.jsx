import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jnc2c7wyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jnc2c7wyt"/>`,
		"fallback": "iconaut:headlight-solid",
	});
}

export default Component;
