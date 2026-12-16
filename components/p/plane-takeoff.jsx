import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fcz9jen3o.css';
import '../../css/d/djq4w7bza.css';
import '../../css/i/i6_64ebtj.css';
import '../../css/r/rijp4jb6p.css';
import '../../css/z/zpegg_bij.css';
import '../../css/j/jlqd4ibbr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="fcz9jen3o"/><path class="djq4w7bza wm-shine"/><path class="i6_64ebtj wm-k"/><path class="rijp4jb6p wm-a"/><path class="zpegg_bij"/><path class="jlqd4ibbr"/></g>`,
		"fallback": "withicons-kawaii:plane-takeoff",
	});
}

export default Component;
