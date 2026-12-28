import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jz3aueb9n.css';
import '../../css/x/x8gumnq1h.css';
import '../../css/v/vxuuswpzb.css';
import '../../css/l/l4t5o10ih.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jz3aueb9n"/><circle class="x8gumnq1h"/><circle class="vxuuswpzb"/><path class="l4t5o10ih"/>`,
		"fallback": "flag:tr-4x3",
	});
}

export default Component;
