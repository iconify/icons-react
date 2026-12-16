import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/a87p1kbrn.css';
import '../../css/h/hfvi514um.css';
import '../../css/s/s9g3ihbef.css';
import '../../css/d/dwu45028t.css';
import '../../css/k/kbbms2bdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="a87p1kbrn wm-shadow"/><path class="hfvi514um"/><path class="s9g3ihbef"/><path class="dwu45028t"/><path class="kbbms2bdx"/></g>`,
		"fallback": "withicons-retro:chili",
	});
}

export default Component;
