import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rxpbo5nku.css';
import '../../css/b/b0nxr4bsn.css';
import '../../css/n/nf5yp-bgy.css';
import '../../css/v/v_qpa3bus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="rxpbo5nku"/><path class="b0nxr4bsn wm-k"/><path class="nf5yp-bgy wm-a"/><path class="v_qpa3bus wm-deco"/></g>`,
		"fallback": "withicons-kawaii:chart-bar-decreasing",
	});
}

export default Component;
