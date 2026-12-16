import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/e/e5glhbz4d.css';
import '../../css/r/rb30jyq9v.css';
import '../../css/r/rhm3cwb_v.css';
import '../../css/w/w4ryxhbck.css';
import '../../css/b/bkatif-of.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="e5glhbz4d"/><path class="rb30jyq9v wm-k"/><path class="rhm3cwb_v wm-k"/><path class="w4ryxhbck wm-a"/><path class="bkatif-of wm-shine"/></g>`,
		"fallback": "withicons-kawaii:jalebi",
	});
}

export default Component;
