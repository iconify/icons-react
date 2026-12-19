import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tltbn3n2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tltbn3n2x"/>`,
		"fallback": "qingicon:snowflake-4",
	});
}

export default Component;
