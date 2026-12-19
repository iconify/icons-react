import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/or7u8s1fm.css';
import '../../css/z/zobcg4b9d.css';
import '../../css/k/k5onilbum.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="or7u8s1fm"/><path class="zobcg4b9d"/><path class="k5onilbum"/></g>`,
		"fallback": "fmicon:information-broken",
	});
}

export default Component;
