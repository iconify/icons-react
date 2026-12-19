import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bcfx9acgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bcfx9acgw"/>`,
		"fallback": "qingicon:confirm",
	});
}

export default Component;
