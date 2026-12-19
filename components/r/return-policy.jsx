import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ubl_dqb1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ubl_dqb1d"/>`,
		"fallback": "siunta:return-policy",
	});
}

export default Component;
