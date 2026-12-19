import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/mr7v7tl3j.css';
import '../../css/p/ppdbetb1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="mr7v7tl3j"/><path class="ppdbetb1a"/></g>`,
		"fallback": "fmicon:bootstrap-broken",
	});
}

export default Component;
