import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/wtmdgbf5n.css';
import '../../css/s/shi82wd7m.css';
import '../../css/j/jttckbchu.css';
import '../../css/a/ag9a38vnm.css';
import '../../css/w/wf_imgbms.css';
import '../../css/m/mwy2m6z_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow wtmdgbf5n"/><path class="shi82wd7m"/><path class="jttckbchu"/><path class="ag9a38vnm"/><path class="wf_imgbms"/><path class="mwy2m6z_e"/></g>`,
		"fallback": "withicons-retro:cassette-tape",
	});
}

export default Component;
