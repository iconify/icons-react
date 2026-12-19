import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/amn8kaccc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="amn8kaccc"/>`,
		"fallback": "qingicon:char-right-curly-bracket",
	});
}

export default Component;
