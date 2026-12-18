import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fykecccob.css';
import '../../css/r/rgbgd3bes.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fykecccob"/><path clip-rule="evenodd" class="rgbgd3bes"/>`,
		"fallback": "pikaicons:eye-on-solid",
	});
}

export default Component;
