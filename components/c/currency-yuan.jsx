import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/w/w4n7_zb-l.css';
import '../../css/z/zkew9u3os.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="w4n7_zb-l"/><path class="zkew9u3os"/></g>`,
		"fallback": "kubai-duotone:currency-yuan",
	});
}

export default Component;
