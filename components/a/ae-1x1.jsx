import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vizirhc_r.css';
import '../../css/f/f8yvg6fch.css';
import '../../css/z/zaosl5byf.css';
import '../../css/v/ve62vjbei.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vizirhc_r"/><path class="f8yvg6fch"/><path class="zaosl5byf"/><path class="ve62vjbei"/>`,
		"fallback": "flag:ae-1x1",
	});
}

export default Component;
