import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/a/a2owjz-yb.css';
import '../../css/q/q4kbaxbfh.css';
import '../../css/n/nvu6zyg8m.css';
import '../../css/j/jq_wje6pl.css';
import '../../css/r/rqut6vb_t.css';
import '../../css/k/ksxzke2ef.css';
import '../../css/t/tt50obcyl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG12TkndYx" x1="9" x2="15" y1="3" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVG12TkndYx)" class="a2owjz-yb"/><path class="q4kbaxbfh wm-s"/><path class="nvu6zyg8m wm-shine"/><path class="jq_wje6pl wm-shine"/><path class="rqut6vb_t wm-shine"/><path class="ksxzke2ef wm-shine"/><path class="tt50obcyl wm-shine"/></g>`,
		"fallback": "withicons-utsav:image-down",
	});
}

export default Component;
