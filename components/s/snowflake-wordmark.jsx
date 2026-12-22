import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xwop75d2k.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xwop75d2k"/>`,
		"fallback": "devicon:snowflake-wordmark",
	});
}

export default Component;
