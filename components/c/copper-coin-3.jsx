import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z7_52kb1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z7_52kb1r"/>`,
		"fallback": "qingicon:copper-coin-3",
	});
}

export default Component;
