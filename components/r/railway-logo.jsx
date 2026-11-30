import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/awxvx0qlx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="awxvx0qlx"/>`,
		"fallback": "kineticons:railway-logo",
	});
}

export default Component;
