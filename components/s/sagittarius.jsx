import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_oov6bpr.css';
import '../../css/k/k9yaaohqa.css';
import '../../css/h/h1d5fac5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l_oov6bpr"/><path class="k9yaaohqa"/><path class="h1d5fac5i"/></g>`,
		"fallback": "fmicon:sagittarius",
	});
}

export default Component;
