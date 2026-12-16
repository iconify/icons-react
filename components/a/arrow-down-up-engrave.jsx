import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/l4bqabitq.css';
import '../../css/u/uyzl22b1e.css';
import '../../css/h/h_-0_1mdp.css';
import '../../css/f/fgb-j-doz.css';
import '../../css/c/c7lfy3bmf.css';
import '../../css/f/fqwcbhb-i.css';
import '../../css/w/w6pcq3b-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="l4bqabitq wm-k"/><path class="uyzl22b1e wm-a"/><path class="h_-0_1mdp wm-shadow"/><path class="fgb-j-doz wm-k"/><path class="c7lfy3bmf wm-a"/><path class="fqwcbhb-i wm-k"/><path class="w6pcq3b-n wm-a"/></g>`,
		"fallback": "withicons:arrow-down-up-engrave",
	});
}

export default Component;
