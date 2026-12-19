import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/s/s7lp8vbal.css';
import '../../css/w/wq8fpf06g.css';
import '../../css/n/nbd31nepy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="s7lp8vbal"/><path class="wq8fpf06g"/><path class="nbd31nepy"/></g>`,
		"fallback": "fmicon:direct-twotone",
	});
}

export default Component;
