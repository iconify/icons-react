import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lomiqkblr.css';
import '../../css/r/r83pu7bhh.css';
import '../../css/n/nckictbxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lomiqkblr"/><path class="r83pu7bhh"/><path class="nckictbxz"/></g>`,
		"fallback": "fmicon:video-twotone",
	});
}

export default Component;
