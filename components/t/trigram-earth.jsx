import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bs7ovbmmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bs7ovbmmc"/>`,
		"fallback": "esoteric:trigram-earth",
	});
}

export default Component;
