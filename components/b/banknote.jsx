import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zkdeksfep.css';
import '../../css/h/h835xtbqc.css';
import '../../css/y/ysny7rqay.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zkdeksfep"/><path class="h835xtbqc"/><path class="ysny7rqay"/></g>`,
		"fallback": "kubai-duotone:banknote",
	});
}

export default Component;
