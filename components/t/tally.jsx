import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r3faxubne.css';
import '../../css/t/t87ohzbeq.css';
import '../../css/f/fh8qvubus.css';
import '../../css/t/t3rq50btb.css';
import '../../css/p/phheenb4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r3faxubne"/><path class="t87ohzbeq"/><path class="fh8qvubus"/><path class="t3rq50btb"/><path class="phheenb4j"/></g>`,
		"fallback": "kineticons:tally",
	});
}

export default Component;
