import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tzzbu-bhf.css';
import '../../css/n/n48ovjhqw.css';
import '../../css/t/tfi_kdbzx.css';
import '../../css/p/pzh0_hr3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="tzzbu-bhf"/><path class="n48ovjhqw"/><path class="tfi_kdbzx"/><path class="pzh0_hr3i"/></g>`,
		"fallback": "fmicon:judge-twotone",
	});
}

export default Component;
