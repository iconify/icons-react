import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mo-8d_kvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mo-8d_kvg"/>`,
		"fallback": "qingicon:government",
	});
}

export default Component;
