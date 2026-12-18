import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rsexsk2ez.css';
import '../../css/g/gr-mi6btv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="rsexsk2ez"/><path clip-rule="evenodd" class="gr-mi6btv"/>`,
		"fallback": "pikaicons:building-apartment-two-duo-solid",
	});
}

export default Component;
