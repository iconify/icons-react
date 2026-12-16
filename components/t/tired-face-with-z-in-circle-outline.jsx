import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eq733cv-d.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eq733cv-d"/>`,
		"fallback": "pinhead:tired-face-with-z-in-circle-outline",
	});
}

export default Component;
