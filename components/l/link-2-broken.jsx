import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h9qem08xd.css';
import '../../css/n/nj5i4pboz.css';
import '../../css/v/v5eig6bne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h9qem08xd"/><path class="nj5i4pboz"/><path class="v5eig6bne"/></g>`,
		"fallback": "fmicon:link-2-broken",
	});
}

export default Component;
