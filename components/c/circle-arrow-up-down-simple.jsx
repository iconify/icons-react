import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ak-h5tq7f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ak-h5tq7f"/>`,
		"fallback": "qingicon:circle-arrow-up-down-simple",
	});
}

export default Component;
