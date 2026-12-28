import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tyi2oma9r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tyi2oma9r"/>`,
		"fallback": "vadivam:candy-cane",
	});
}

export default Component;
