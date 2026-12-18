import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-mmyxb2y.css';
import '../../css/k/k5ovv3t6p.css';
import '../../css/g/gknd3cbtc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b-mmyxb2y"/><path class="k5ovv3t6p"/><path class="gknd3cbtc"/></g>`,
		"fallback": "biskit:folder-download",
	});
}

export default Component;
