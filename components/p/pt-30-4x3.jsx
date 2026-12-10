import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kl-0tdb1u.css';
import '../../css/u/udun7ibuq.css';
import '../../css/y/y05ll51-x.css';
import '../../css/g/gt8h2xczi.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kl-0tdb1u"/><path class="udun7ibuq"/><path class="y05ll51-x"/><path class="gt8h2xczi"/>`,
		"fallback": "flag:pt-30-4x3",
	});
}

export default Component;
