import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mbx8bbcdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mbx8bbcdc"/>`,
		"fallback": "pikaicons:coffee-cup-01",
	});
}

export default Component;
