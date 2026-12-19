import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w9t4z51wu.css';
import '../../css/d/d8eexibnr.css';
import '../../css/q/quvyvkb5d.css';
import '../../css/v/vx60v9pcm.css';
import '../../css/a/aymcy6h_w.css';
import '../../css/a/awkbbybfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="w9t4z51wu"/><path class="d8eexibnr"/><path class="quvyvkb5d"/><path class="vx60v9pcm"/><path class="aymcy6h_w"/><path class="awkbbybfo"/></g>`,
		"fallback": "fmicon:airpods",
	});
}

export default Component;
