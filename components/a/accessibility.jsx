import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/f/f9hi2cb2o.css';
import '../../css/i/impcstanx.css';
import '../../css/k/k7_fegb6h.css';
import '../../css/b/b7iqvhw2b.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="f9hi2cb2o"/><path class="impcstanx"/><path class="k7_fegb6h"/><path class="b7iqvhw2b"/></g>`,
		"fallback": "kubai-duotone:accessibility",
	});
}

export default Component;
