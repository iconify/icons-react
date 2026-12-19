import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rzo72qb5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rzo72qb5y"/>`,
		"fallback": "fmicon:bucket-square-bold",
	});
}

export default Component;
