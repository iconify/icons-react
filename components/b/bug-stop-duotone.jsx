import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/on5zrxi7y.css';
import '../../css/e/ecoomzblp.css';
import '../../css/h/h2g27lb-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="on5zrxi7y"/><path class="ecoomzblp"/><path class="h2g27lb-s"/></g>`,
		"fallback": "lucide-extended:bug-stop-duotone",
	});
}

export default Component;
