import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zhsl3acbt.css';
import '../../css/a/avxvc7bhm.css';
import '../../css/z/zqq75vuqi.css';
import '../../css/b/b5_1dcbci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow zhsl3acbt"/><path class="avxvc7bhm wm-shadow"/><path class="zqq75vuqi"/><path class="b5_1dcbci"/></g>`,
		"fallback": "withicons-brutal:leafy-green",
	});
}

export default Component;
