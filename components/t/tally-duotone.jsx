import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j1tvwejhn.css';
import '../../css/e/egxngrbff.css';
import '../../css/w/wfp4ppbhs.css';
import '../../css/r/r8ilyg-ko.css';
import '../../css/w/wlbbx-b1v.css';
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
		"content": `<g class="dt0cm9dhy"><path class="j1tvwejhn"/><path class="egxngrbff"/><path class="wfp4ppbhs"/><path class="r8ilyg-ko"/><path class="wlbbx-b1v"/><path class="r3faxubne"/><path class="t87ohzbeq"/><path class="fh8qvubus"/><path class="t3rq50btb"/><path class="phheenb4j"/></g>`,
		"fallback": "kineticons:tally-duotone",
	});
}

export default Component;
