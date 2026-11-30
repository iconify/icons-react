import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cvyuhd9-k.css';
import '../../css/p/pbln0c-vi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="cvyuhd9-k"/><path class="pbln0c-vi"/></g>`,
		"fallback": "lucide-extended:columns-2-plus-right-duotone",
	});
}

export default Component;
