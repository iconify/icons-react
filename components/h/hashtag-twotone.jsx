import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/o3b07gadh.css';
import '../../css/u/uy5h9v1dx.css';
import '../../css/t/tokx6ighc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="o3b07gadh"/><path class="uy5h9v1dx"/><path class="tokx6ighc"/></g></g>`,
		"fallback": "fmicon:hashtag-twotone",
	});
}

export default Component;
