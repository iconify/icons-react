import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xt0_0zb4f.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/or7u8s1fm.css';
import '../../css/k/k5onilbum.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xt0_0zb4f"/><g class="n52mgrb1s"><path class="or7u8s1fm"/><path class="k5onilbum"/></g></g>`,
		"fallback": "fmicon:information-twotone",
	});
}

export default Component;
