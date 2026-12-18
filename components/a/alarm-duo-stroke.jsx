import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ri7eyjcjv.css';
import '../../css/b/bfr--nb5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ri7eyjcjv"/><path class="bfr--nb5p"/>`,
		"fallback": "pikaicons:alarm-duo-stroke",
	});
}

export default Component;
