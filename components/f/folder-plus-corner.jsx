import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/h/hy4bqtl8s.css';
import '../../css/g/g7liyfb6o.css';
import '../../css/k/k855fccup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="hy4bqtl8s"/><path class="g7liyfb6o"/><path class="k855fccup"/></g>`,
		"fallback": "matita:folder-plus-corner",
	});
}

export default Component;
