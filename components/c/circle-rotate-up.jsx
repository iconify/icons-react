import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tsueb5n2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tsueb5n2j"/>`,
		"fallback": "qingicon:circle-rotate-up",
	});
}

export default Component;
