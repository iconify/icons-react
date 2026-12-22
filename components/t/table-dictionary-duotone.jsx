import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s_jummbuh.css';
import '../../css/i/ip0ttws8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="s_jummbuh"/><path class="ip0ttws8e"/></g>`,
		"fallback": "lucide-extended:table-dictionary-duotone",
	});
}

export default Component;
