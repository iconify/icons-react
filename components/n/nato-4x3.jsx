import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tsc_71r4j.css';
import '../../css/e/ec7qfm37g.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tsc_71r4j"/><path class="ec7qfm37g"/>`,
		"fallback": "flag:nato-4x3",
	});
}

export default Component;
