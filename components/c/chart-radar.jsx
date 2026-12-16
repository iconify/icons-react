import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/g/g83yo2b0c.css';
import '../../css/b/booto4sad.css';
import '../../css/w/wnrlb0btw.css';
import '../../css/n/nw6034bpr.css';
import '../../css/v/v3bzhxbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="g83yo2b0c"/><path class="booto4sad wm-shine"/><path class="wm-k wnrlb0btw"/><path class="nw6034bpr wm-a"/><path class="v3bzhxbbh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:chart-radar",
	});
}

export default Component;
