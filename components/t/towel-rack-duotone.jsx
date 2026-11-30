import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w67sa0bir.css';
import '../../css/j/jw2mi4bsr.css';
import '../../css/c/c9e5pnbdv.css';
import '../../css/s/s5h_40b4j.css';
import '../../css/q/qfm8r9bbj.css';
import '../../css/q/qd-8opbrn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w67sa0bir"/><path class="jw2mi4bsr"/><path class="c9e5pnbdv"/><path class="s5h_40b4j"/><path class="qfm8r9bbj"/><path class="qd-8opbrn"/></g>`,
		"fallback": "kineticons:towel-rack-duotone",
	});
}

export default Component;
