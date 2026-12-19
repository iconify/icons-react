import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lj9cul0xg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lj9cul0xg"/>`,
		"fallback": "qingicon:chart-boxplot",
	});
}

export default Component;
