import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/f/fcay35dff.css';
import '../../css/x/xoltp0bnw.css';
import '../../css/e/edb_oob3e.css';
import '../../css/q/qfvkubzqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="fcay35dff"/><path class="xoltp0bnw"/><path class="edb_oob3e"/><path class="qfvkubzqf"/></g>`,
		"fallback": "biskit:mail-search-2",
	});
}

export default Component;
