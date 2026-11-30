import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k9uuk5biv.css';
import '../../css/g/gz92ib4fz.css';
import '../../css/q/qutx04bea.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k9uuk5biv"/><path class="gz92ib4fz"/><path class="qutx04bea"/></g>`,
		"fallback": "kubai-duotone:file-code",
	});
}

export default Component;
