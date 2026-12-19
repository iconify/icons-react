import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aiwv3f04i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aiwv3f04i"/>`,
		"fallback": "qingicon:cloud-hybrid",
	});
}

export default Component;
