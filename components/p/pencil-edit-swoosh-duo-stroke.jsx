import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fv2s7rpsh.css';
import '../../css/g/ghtlj_brh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fv2s7rpsh"/><path class="ghtlj_brh"/>`,
		"fallback": "pikaicons:pencil-edit-swoosh-duo-stroke",
	});
}

export default Component;
