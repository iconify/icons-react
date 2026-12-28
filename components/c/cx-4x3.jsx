import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tk6pn2brg.css';
import '../../css/d/dwt66o96v.css';
import '../../css/c/cx15zb7wo.css';
import '../../css/p/p9_tjxb5t.css';
import '../../css/v/vn1itb-0u.css';
import '../../css/e/e9348phnl.css';
import '../../css/m/mawgkib0f.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tk6pn2brg"/><path class="dwt66o96v"/><circle class="cx15zb7wo"/><path class="p9_tjxb5t"/><path class="vn1itb-0u"/><path class="e9348phnl"/><path class="mawgkib0f"/>`,
		"fallback": "flag:cx-4x3",
	});
}

export default Component;
