import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vyhvrm_zt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vyhvrm_zt"/>`,
		"fallback": "iconaut:outlet-type-a-solid",
	});
}

export default Component;
