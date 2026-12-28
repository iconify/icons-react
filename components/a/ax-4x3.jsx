import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ne6qvg6tg.css';
import '../../css/s/sqyv0rbqp.css';
import '../../css/a/a9_u9nbpw.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ne6qvg6tg"/><path class="sqyv0rbqp"/><path class="a9_u9nbpw"/>`,
		"fallback": "flag:ax-4x3",
	});
}

export default Component;
