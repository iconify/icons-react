import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m5e6rvo9z.css';
import '../../css/c/c2aa_qliq.css';
import '../../css/v/vz4cx9bhr.css';
import '../../css/r/rhhb8cc0g.css';
import '../../css/n/nqnw98byf.css';
import '../../css/c/c7dgfu7wx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m5e6rvo9z"/><path class="c2aa_qliq"/><path class="vz4cx9bhr"/><path class="rhhb8cc0g"/><path class="nqnw98byf"/><path class="c7dgfu7wx"/></g>`,
		"fallback": "kineticons:align-vertical-distribute-start-filled",
	});
}

export default Component;
