import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eqfqgu3gf.css';
import '../../css/o/o9ffdfb9u.css';
import '../../css/b/b1-ybdbrq.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eqfqgu3gf"/><path class="o9ffdfb9u"/><path class="b1-ybdbrq"/>`,
		"fallback": "flag:fr-4x3",
	});
}

export default Component;
