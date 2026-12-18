import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wo2aidtjj.css';
import '../../css/c/ctpk8ac1o.css';
import '../../css/g/gg6rpzbil.css';
import '../../css/g/gj5j6cbpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wo2aidtjj"/><path class="ctpk8ac1o"/><path class="gg6rpzbil"/><path class="gj5j6cbpo"/></g>`,
		"fallback": "biskit:search-status-2",
	});
}

export default Component;
