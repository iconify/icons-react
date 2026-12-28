import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z6uldcccp.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z6uldcccp"/>`,
		"fallback": "gravity-ui:layout-split-rows-mixed",
	});
}

export default Component;
