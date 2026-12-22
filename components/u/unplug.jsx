import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/z5a270brh.css';
import '../../css/d/d6s253bth.css';
import '../../css/f/fjiyp9b6b.css';
import '../../css/x/x69gtrb4g.css';
import '../../css/u/ui751dy0p.css';
import '../../css/o/o1n08jbct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="z5a270brh"/><path class="d6s253bth"/><path class="fjiyp9b6b"/><path class="x69gtrb4g"/><path class="ui751dy0p"/><path class="o1n08jbct"/></g>`,
		"fallback": "matita:unplug",
	});
}

export default Component;
