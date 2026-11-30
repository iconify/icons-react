import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vcj1mg1en.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vcj1mg1en"/>`,
		"fallback": "kineticons:awesome-lists-logo",
	});
}

export default Component;
