import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b75oc8had.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b75oc8had"/>`,
		"fallback": "pullo:globe-simple-clock-thin",
	});
}

export default Component;
