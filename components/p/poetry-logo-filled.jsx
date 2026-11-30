import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/huzipe3pp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="huzipe3pp"/>`,
		"fallback": "kineticons:poetry-logo-filled",
	});
}

export default Component;
