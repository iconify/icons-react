import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bvf_qsbim.css';
import '../../css/e/ek4azrb3b.css';
import '../../css/d/d8dm4kbho.css';
import '../../css/l/l5z8ztbgv.css';
import '../../css/m/mdjajthku.css';
import '../../css/n/n7u82wbxe.css';
import '../../css/j/j1u5_8b9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="bvf_qsbim"/><path class="ek4azrb3b wm-k"/><path class="d8dm4kbho wm-a"/><path class="l5z8ztbgv wm-s"/><path class="mdjajthku wm-k"/><path class="n7u82wbxe wm-a"/><path class="j1u5_8b9u wm-s"/></g>`,
		"fallback": "withicons:package-search-sketch",
	});
}

export default Component;
