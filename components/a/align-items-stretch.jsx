import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uf9kwfb-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uf9kwfb-n"/>`,
		"fallback": "qingicon:align-items-stretch",
	});
}

export default Component;
