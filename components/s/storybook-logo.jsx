import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hk_3jehra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hk_3jehra"/>`,
		"fallback": "kineticons:storybook-logo",
	});
}

export default Component;
