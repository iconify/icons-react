import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p_zj6lb6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p_zj6lb6b"/>`,
		"fallback": "qingicon:chart-line-up-no-axes",
	});
}

export default Component;
