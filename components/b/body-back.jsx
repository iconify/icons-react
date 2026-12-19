import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p_tf5cbwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p_tf5cbwd"/>`,
		"fallback": "qingicon:body-back",
	});
}

export default Component;
