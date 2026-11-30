import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lm4legbua.css';
import '../../css/b/b3gj9mbdr.css';
import '../../css/r/r6083bbqm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="lm4legbua"/><path class="b3gj9mbdr"/><path class="r6083bbqm"/></g>`,
		"fallback": "lucide-extended:elevator-duotone",
	});
}

export default Component;
