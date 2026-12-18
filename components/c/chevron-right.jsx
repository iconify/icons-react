import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tcz_zy7bt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tcz_zy7bt"/>`,
		"fallback": "pikaicons:chevron-right",
	});
}

export default Component;
