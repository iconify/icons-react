import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s1tiw97ko.css';
import '../../css/c/cixuqxu9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="s1tiw97ko"/><path class="cixuqxu9f"/></g>`,
		"fallback": "lucide-extended:vibrate-duotone",
	});
}

export default Component;
