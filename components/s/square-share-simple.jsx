import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n4xf_gsse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n4xf_gsse"/>`,
		"fallback": "qingicon:square-share-simple",
	});
}

export default Component;
