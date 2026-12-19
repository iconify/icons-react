import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mwf4c407c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mwf4c407c"/>`,
		"fallback": "qingicon:person-walk",
	});
}

export default Component;
