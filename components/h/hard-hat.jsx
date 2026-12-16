import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/m7whhdp2r.css';
import '../../css/q/qesj9notq.css';
import '../../css/x/xam04jaun.css';
import '../../css/l/lpz427lly.css';
import '../../css/c/cqft36b0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="m7whhdp2r wm-shadow"/><path class="qesj9notq wm-shadow"/><path class="xam04jaun"/><path class="lpz427lly"/><path class="cqft36b0l"/></g>`,
		"fallback": "withicons-brutal:hard-hat",
	});
}

export default Component;
