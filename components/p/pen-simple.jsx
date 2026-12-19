import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gtdng1gvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gtdng1gvw"/>`,
		"fallback": "qingicon:pen-simple",
	});
}

export default Component;
