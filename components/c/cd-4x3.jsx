import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vbehc1c4q.css';
import '../../css/j/jp8yj82zf.css';
import '../../css/d/dh8u4eiln.css';
import '../../css/a/aq_d89b6q.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vbehc1c4q"/><path class="jp8yj82zf"/><path class="dh8u4eiln"/><path class="aq_d89b6q"/>`,
		"fallback": "flag:cd-4x3",
	});
}

export default Component;
