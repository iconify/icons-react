import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aw_qod65h.css';
import '../../css/s/sqc8azb4c.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aw_qod65h"/><path class="sqc8azb4c"/>`,
		"fallback": "flag:se-4x3",
	});
}

export default Component;
