import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k-eavw8_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k-eavw8_a"/>`,
		"fallback": "qingicon:repeat-simple-one",
	});
}

export default Component;
