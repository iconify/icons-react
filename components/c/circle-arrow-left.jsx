import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xt4bqbbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xt4bqbbia"/>`,
		"fallback": "qingicon:circle-arrow-left",
	});
}

export default Component;
