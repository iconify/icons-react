import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i3jxg4b6g.css';
import '../../css/t/txva6ic1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="i3jxg4b6g"/><path class="txva6ic1h"/></g>`,
		"fallback": "lucide-extended:rectangle-horizontal-duotone",
	});
}

export default Component;
