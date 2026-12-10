import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jz3aueb9n.css';
import '../../css/j/j2blrcb3s.css';
import '../../css/f/fu6x5wb-m.css';
import '../../css/b/btnjj_bne.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jz3aueb9n"/><circle class="j2blrcb3s"/><circle class="fu6x5wb-m"/><path class="btnjj_bne"/>`,
		"fallback": "flag:tr-4x3",
	});
}

export default Component;
