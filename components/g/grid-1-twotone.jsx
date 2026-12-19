import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/o8i01xbxz.css';
import '../../css/p/pfv4isacv.css';
import '../../css/l/lu5gijbri.css';
import '../../css/h/h-2cdkb6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="o8i01xbxz"/><path class="pfv4isacv"/><path class="lu5gijbri"/><path class="h-2cdkb6k"/></g></g>`,
		"fallback": "fmicon:grid-1-twotone",
	});
}

export default Component;
