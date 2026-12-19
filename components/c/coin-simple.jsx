import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o4c7yi1iu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o4c7yi1iu"/>`,
		"fallback": "qingicon:coin-simple",
	});
}

export default Component;
