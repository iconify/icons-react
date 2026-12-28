import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ka2j-7_4y.css';
import '../../css/l/lm6pm0b8y.css';
import '../../css/l/l7h457b2f.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ka2j-7_4y"/><path class="lm6pm0b8y"/><path class="l7h457b2f"/>`,
		"fallback": "flag:bw-4x3",
	});
}

export default Component;
