import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/naijyp_2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="naijyp_2j"/>`,
		"fallback": "hugeicons:panel-right",
	});
}

export default Component;
