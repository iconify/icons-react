import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k-kdkih5h.css';
import '../../css/w/wt85szblx.css';
import '../../css/p/ptd7jgbpa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k-kdkih5h"/><path class="wt85szblx"/><path clip-rule="evenodd" class="ptd7jgbpa"/></g>`,
		"fallback": "lucide-extended:map-pinned-duotone",
	});
}

export default Component;
