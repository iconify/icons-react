import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/iu038qbkl.css';
import '../../css/s/s9ziy4b6m.css';
import '../../css/a/a17tz6a4b.css';
import '../../css/o/o9k53r60f.css';
import '../../css/m/mm4mwwbeh.css';
import '../../css/w/wqtlj8bfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="iu038qbkl wm-shadow"/><path class="s9ziy4b6m"/><path class="a17tz6a4b"/><path class="o9k53r60f"/><path class="mm4mwwbeh"/><path class="wqtlj8bfx"/></g>`,
		"fallback": "withicons-retro:violin",
	});
}

export default Component;
