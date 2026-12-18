import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fk39zbcnl.css';
import '../../css/z/zootj97ob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fk39zbcnl"/><path class="zootj97ob"/>`,
		"fallback": "pikaicons:mic-on-contrast",
	});
}

export default Component;
