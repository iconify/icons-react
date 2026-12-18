import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hvrjvvryw.css';
import '../../css/g/g58jcsbws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hvrjvvryw"/><path clip-rule="evenodd" class="g58jcsbws"/>`,
		"fallback": "pikaicons:github-duo-stroke",
	});
}

export default Component;
