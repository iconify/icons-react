import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tk6pn2brg.css';
import '../../css/z/zi88q4eyp.css';
import '../../css/x/x4nm_rb1p.css';
import '../../css/j/jki8_bcao.css';
import '../../css/e/eb61o5kly.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tk6pn2brg"/><path class="zi88q4eyp"/><path class="x4nm_rb1p"/><path class="jki8_bcao"/><path class="eb61o5kly"/>`,
		"fallback": "flag:sh-4x3",
	});
}

export default Component;
