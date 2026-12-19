import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g9kw75brt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g9kw75brt"/>`,
		"fallback": "qingicon:virtual-nas",
	});
}

export default Component;
