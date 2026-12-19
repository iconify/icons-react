import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r40hkhxxs.css';
import '../../css/n/nse2gjbxc.css';
import '../../css/n/nlfqqub6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r40hkhxxs"/><path class="nse2gjbxc"/><path class="nlfqqub6j"/></g>`,
		"fallback": "fmicon:wallet-broken",
	});
}

export default Component;
