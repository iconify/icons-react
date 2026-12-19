import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b4db-achd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b4db-achd"/>`,
		"fallback": "fmicon:aave-aave-bold",
	});
}

export default Component;
