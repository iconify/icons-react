import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t2k2c0rol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t2k2c0rol"/>`,
		"fallback": "qingicon:char-asterisk-simple",
	});
}

export default Component;
