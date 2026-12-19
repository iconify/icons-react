import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eqz57emjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eqz57emjn"/>`,
		"fallback": "qingicon:copper-coin-4",
	});
}

export default Component;
