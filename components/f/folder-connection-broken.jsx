import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n30k0z4xd.css';
import '../../css/u/um4m1ibxv.css';
import '../../css/s/sttf3pbyw.css';
import '../../css/w/wwgwedcai.css';
import '../../css/x/xg7o0z97r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="n30k0z4xd"/><path class="um4m1ibxv"/><path class="sttf3pbyw"/><path class="wwgwedcai"/><path class="xg7o0z97r"/></g>`,
		"fallback": "fmicon:folder-connection-broken",
	});
}

export default Component;
