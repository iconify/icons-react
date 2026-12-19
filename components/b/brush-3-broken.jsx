import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdyehvq6z.css';
import '../../css/a/a4_0ngbzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fdyehvq6z"/><path class="a4_0ngbzd"/></g>`,
		"fallback": "fmicon:brush-3-broken",
	});
}

export default Component;
