import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/wf0sd5tkq.css';
import '../../css/o/ob__cf3-f.css';
import '../../css/k/kphivm8wt.css';
import '../../css/w/whex29bek.css';
import '../../css/u/uohmvhbkg.css';
import '../../css/i/iau068xyh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wf0sd5tkq wm-shadow"/><path class="ob__cf3-f"/><path class="kphivm8wt"/><path class="whex29bek"/><path class="uohmvhbkg"/><path class="iau068xyh"/></g>`,
		"fallback": "withicons-retro:pretzel",
	});
}

export default Component;
