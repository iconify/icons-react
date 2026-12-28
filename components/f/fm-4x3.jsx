import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/loxjsacwk.css';
import '../../css/c/ci3ecjbnd.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="loxjsacwk"/><path class="ci3ecjbnd"/>`,
		"fallback": "flag:fm-4x3",
	});
}

export default Component;
