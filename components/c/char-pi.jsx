import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gzd1yydum.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gzd1yydum"/>`,
		"fallback": "qingicon:char-pi",
	});
}

export default Component;
