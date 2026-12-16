import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/n/na1xg8ydw.css';
import '../../css/c/c0oq4ac1p.css';
import '../../css/x/x4f9ujbmm.css';
import '../../css/v/v3bzhxbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="na1xg8ydw wm-k"/><path class="c0oq4ac1p wm-a"/><path class="wm-s x4f9ujbmm"/><path class="v3bzhxbbh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:heading-4",
	});
}

export default Component;
