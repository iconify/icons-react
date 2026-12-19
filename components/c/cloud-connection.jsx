import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/m6bc7rb-w.css';
import '../../css/n/n30k0z4xd.css';
import '../../css/u/u9prk0bvw.css';
import '../../css/s/sttf3pbyw.css';
import '../../css/w/wwgwedcai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="m6bc7rb-w"/><path class="n30k0z4xd"/><path class="u9prk0bvw"/><path class="sttf3pbyw"/><path class="wwgwedcai"/></g>`,
		"fallback": "fmicon:cloud-connection",
	});
}

export default Component;
