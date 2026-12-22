import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/a6odftksa.css';
import '../../css/j/ja4k3f1jw.css';
import '../../css/g/g6ens0xwa.css';
import '../../css/j/ju_osz_8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="a6odftksa"/><path class="ja4k3f1jw"/><path class="g6ens0xwa"/><path class="ju_osz_8u"/></g>`,
		"fallback": "matita:rotate-3d",
	});
}

export default Component;
