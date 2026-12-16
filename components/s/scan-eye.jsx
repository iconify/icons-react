import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/ir0it-bct.css';
import '../../css/m/mx0ir27no.css';
import '../../css/k/k-o4cq-7i.css';
import '../../css/a/ahp-7xo1p.css';
import '../../css/e/e4ehvrk0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ir0it-bct"/><path class="mx0ir27no"/><path class="k-o4cq-7i wm-k"/><path class="ahp-7xo1p wm-a"/><path class="e4ehvrk0f wm-deco"/></g>`,
		"fallback": "withicons-kawaii:scan-eye",
	});
}

export default Component;
