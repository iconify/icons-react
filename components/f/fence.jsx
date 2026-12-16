import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/smbizwffz.css';
import '../../css/j/j58njnb1e.css';
import '../../css/u/uxrjhrbti.css';
import '../../css/t/tadqrqmul.css';
import '../../css/k/kiiv9pbuz.css';
import '../../css/f/fu2y_ebek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="smbizwffz wm-shadow"/><path class="j58njnb1e wm-shadow"/><path class="uxrjhrbti"/><path class="tadqrqmul"/><path class="kiiv9pbuz"/><path class="fu2y_ebek"/></g>`,
		"fallback": "withicons-brutal:fence",
	});
}

export default Component;
