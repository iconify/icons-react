import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t2l1hlbib.css';
import '../../css/v/vloawmbch.css';
import '../../css/k/k2iftj58s.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t2l1hlbib"/><path class="vloawmbch"/><rect class="k2iftj58s"/>`,
		"fallback": "selfhst:atlas-ourplace",
	});
}

export default Component;
