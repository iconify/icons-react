import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kh-qg91fm.css';
import '../../css/z/zgol9ha-f.css';
import '../../css/w/wjhg1426q.css';
import '../../css/w/ww1nvcbtm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kh-qg91fm"/><path class="zgol9ha-f"/><circle class="wjhg1426q"/><circle class="ww1nvcbtm"/></g>`,
		"fallback": "nodo:wolf",
	});
}

export default Component;
