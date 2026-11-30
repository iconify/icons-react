import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/phv1_m8oj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="phv1_m8oj"/>`,
		"fallback": "kineticons:codecademy-logo",
	});
}

export default Component;
