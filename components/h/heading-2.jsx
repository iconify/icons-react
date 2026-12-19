import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dik350bdd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dik350bdd"/>`,
		"fallback": "qingicon:heading-2",
	});
}

export default Component;
