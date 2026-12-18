import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/z/zzpwdmbdo.css';
import '../../css/c/cidikfavb.css';
import '../../css/b/bo4u9nbst.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="zzpwdmbdo"/><path class="cidikfavb"/><path class="bo4u9nbst"/></g>`,
		"fallback": "biskit:component",
	});
}

export default Component;
