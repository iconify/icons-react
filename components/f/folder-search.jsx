import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lnr803-jf.css';
import '../../css/o/owhquoecx.css';
import '../../css/u/um1d1qbjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lnr803-jf"/><path class="owhquoecx"/><path class="um1d1qbjl"/></g>`,
		"fallback": "biskit:folder-search",
	});
}

export default Component;
