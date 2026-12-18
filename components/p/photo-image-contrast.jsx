import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ruujnfj_x.css';
import '../../css/j/j-bu8sbyb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ruujnfj_x"/><path class="j-bu8sbyb"/>`,
		"fallback": "pikaicons:photo-image-contrast",
	});
}

export default Component;
