import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e171_pfxq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e171_pfxq"/>`,
		"fallback": "qingicon:paint-roller",
	});
}

export default Component;
