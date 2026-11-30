import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pxgijf-4n.css';
import '../../css/w/wy_vpedxn.css';
import '../../css/d/dy5rzeb6i.css';
import '../../css/s/s5u3hnupm.css';
import '../../css/b/bzz34hdxj.css';
import '../../css/z/zyz36ibdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pxgijf-4n"/><path class="wy_vpedxn"/><path class="dy5rzeb6i"/><path class="s5u3hnupm"/><path class="bzz34hdxj"/><path class="zyz36ibdg"/></g>`,
		"fallback": "kubai-line:calendar-check",
	});
}

export default Component;
