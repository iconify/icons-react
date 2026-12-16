import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qt6qvmbmj.css';
import '../../css/v/vafj5eblc.css';
import '../../css/c/c3lfy2bvz.css';
import '../../css/r/r1_twtbkq.css';
import '../../css/o/oxopqbbux.css';
import '../../css/i/inb2tq-ox.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="qt6qvmbmj wm-k"/><path class="vafj5eblc wm-k"/><path class="c3lfy2bvz wm-k"/><path class="r1_twtbkq wm-a"/><path class="oxopqbbux wm-a"/><path class="inb2tq-ox wm-a"/></g>`,
		"fallback": "withicons-anime:arrow-right-left",
	});
}

export default Component;
