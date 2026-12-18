import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u3kajmbar.css';
import '../../css/p/pbze-1b8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u3kajmbar"/><path class="pbze-1b8y"/>`,
		"fallback": "pikaicons:3d-object-cube-duo-stroke",
	});
}

export default Component;
