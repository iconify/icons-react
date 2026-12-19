import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/apbtlob4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="apbtlob4f"/>`,
		"fallback": "qingicon:square-chevron-right",
	});
}

export default Component;
