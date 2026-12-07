import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ao_6a9jhm.css';
import '../../css/q/qsgvu3bql.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ao_6a9jhm"/><path class="qsgvu3bql"/>`,
		"fallback": "qlementine-icons:light-bulb-16",
	});
}

export default Component;
