import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/i/izd1jrlvs.css';
import '../../css/j/jgch0kbwe.css';
import '../../css/w/wv5d1zbrl.css';
import '../../css/r/rwfa8cb-a.css';
import '../../css/f/f7u-1cb1c.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="izd1jrlvs"/><path class="jgch0kbwe"/><path class="wv5d1zbrl"/><path class="rwfa8cb-a"/><path class="f7u-1cb1c"/></g>`,
		"fallback": "kubai-duotone:move",
	});
}

export default Component;
