import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bi12bsetm.css';
import '../../css/b/bluvd3bvu.css';
import '../../css/y/yw8uu6bvy.css';
import '../../css/y/yqy5fvb3e.css';
import '../../css/l/ljymfbb9n.css';
import '../../css/o/o4l647jnf.css';

const viewBox = {"width":228,"height":50};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="bi12bsetm"><path class="bluvd3bvu"/><path class="yw8uu6bvy"/><path class="yqy5fvb3e"/><path class="ljymfbb9n"/><path class="o4l647jnf"/></g>`,
		"fallback": "thesvg-color:airchat",
	});
}

export default Component;
