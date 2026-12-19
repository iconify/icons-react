import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aks2unban.css';
import '../../css/f/fu8ng_azs.css';
import '../../css/n/ny08qeb9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aks2unban"/><path class="fu8ng_azs"/><path class="ny08qeb9u"/></g>`,
		"fallback": "fmicon:filter-search",
	});
}

export default Component;
