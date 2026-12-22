import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d8kyamb5m.css';
import '../../css/x/xrygmlbkd.css';
import '../../css/s/scrjrq4pb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="d8kyamb5m"/><path class="xrygmlbkd"/><path class="scrjrq4pb"/></g>`,
		"fallback": "lucide-extended:bug-x-duotone",
	});
}

export default Component;
