import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t4svera8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t4svera8c"/>`,
		"fallback": "kubai-line:asterisk",
	});
}

export default Component;
