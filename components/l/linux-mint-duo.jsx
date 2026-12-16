import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lhykgqbjj.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/flmw145rc.css';
import '../../css/r/rhzmazuol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lhykgqbjj secondary"/><g class="dt0cm9dhy primary"><path class="flmw145rc"/><path class="rhzmazuol"/></g>`,
		"fallback": "iconaut:linux-mint-duo",
	});
}

export default Component;
