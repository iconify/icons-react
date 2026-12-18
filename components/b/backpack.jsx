import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yllwa9b4x.css';
import '../../css/f/f0pnr5b0u.css';
import '../../css/v/vy-ncib-z.css';
import '../../css/h/hwifnpb2v.css';
import '../../css/a/aewalzb3w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yllwa9b4x"/><path class="f0pnr5b0u"/><path class="vy-ncib-z"/><path class="hwifnpb2v"/><path class="aewalzb3w"/></g>`,
		"fallback": "biskit:backpack",
	});
}

export default Component;
