import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tpa3wfbjs.css';
import '../../css/d/dq3zspbim.css';
import '../../css/g/g54hgebzp.css';
import '../../css/w/wb3c7x6fa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="tpa3wfbjs"/><path class="dq3zspbim wm-k"/><path class="g54hgebzp wm-a"/><path class="wb3c7x6fa wm-deco"/></g>`,
		"fallback": "withicons-kawaii:rotate-3d",
	});
}

export default Component;
