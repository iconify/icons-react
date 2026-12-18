import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uk24mfbuz.css';
import '../../css/x/xnhd3qfhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uk24mfbuz"/><path class="xnhd3qfhr"/>`,
		"fallback": "pikaicons:code-duo-stroke",
	});
}

export default Component;
