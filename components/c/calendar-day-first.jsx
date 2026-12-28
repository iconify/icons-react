import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u3z8yghkj.css';
import '../../css/x/xmj-xttmi.css';
import '../../css/j/jhxi-trnl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u3z8yghkj"/><circle class="xmj-xttmi"/><rect class="jhxi-trnl"/></g>`,
		"fallback": "lucide:calendar-day-first",
	});
}

export default Component;
