import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mdjep3xka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mdjep3xka"/>`,
		"fallback": "vadivam:layer-arrow-up",
	});
}

export default Component;
