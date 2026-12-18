import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cwrerl36a.css';
import '../../css/s/s7pkstbec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cwrerl36a"/><path class="s7pkstbec"/>`,
		"fallback": "pikaicons:folder-duo-stroke",
	});
}

export default Component;
