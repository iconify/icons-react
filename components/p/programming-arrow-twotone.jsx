import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/po4ixjbcr.css';
import '../../css/l/lh6s62bie.css';
import '../../css/k/kjsc5zwby.css';
import '../../css/y/ycycu14lz.css';
import '../../css/x/xxme0bc9p.css';
import '../../css/x/xqdf08b9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="po4ixjbcr"/><path class="lh6s62bie"/></g><path class="kjsc5zwby"/><path class="ycycu14lz"/><path class="xxme0bc9p"/><path class="xqdf08b9n"/></g>`,
		"fallback": "fmicon:programming-arrow-twotone",
	});
}

export default Component;
