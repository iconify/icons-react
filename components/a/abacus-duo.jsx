import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r9r10rr8j.css';
import '../../css/v/v115apbna.css';
import '../../css/i/i4gr2t_9b.css';
import '../../css/z/zawbi9b4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r9r10rr8j"/><path class="v115apbna"/><path class="i4gr2t_9b"/><path class="zawbi9b4u"/></g>`,
		"fallback": "withicons:abacus-duo",
	});
}

export default Component;
