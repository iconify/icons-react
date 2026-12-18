import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sii53yb0v.css';
import '../../css/g/gj983qbjb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sii53yb0v"/><path class="gj983qbjb"/>`,
		"fallback": "pikaicons:mic-on-solid",
	});
}

export default Component;
