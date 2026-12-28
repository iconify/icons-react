import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/az05crb7g.css';
import '../../css/x/xocoj9bjf.css';
import '../../css/k/k2vlt1baq.css';
import '../../css/j/ju3k4fcdh.css';
import '../../css/f/feerf2bbb.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="az05crb7g"/><path class="xocoj9bjf"/><path class="k2vlt1baq"/><path class="ju3k4fcdh"/><path class="feerf2bbb"/>`,
		"fallback": "flag:nf-4x3",
	});
}

export default Component;
