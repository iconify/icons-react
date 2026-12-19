import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/prd2lfbrb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="prd2lfbrb"/>`,
		"fallback": "qingicon:lamp-ceiling",
	});
}

export default Component;
